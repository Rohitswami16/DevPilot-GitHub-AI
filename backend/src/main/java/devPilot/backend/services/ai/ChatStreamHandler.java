package devPilot.backend.services.ai;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import devPilot.backend.dto.ChatMessageResponse;
import devPilot.backend.dto.CitationDto;
import devPilot.backend.entity.ChatMessage;
import devPilot.backend.entity.MessageRole;
import devPilot.backend.repository.ChatMessageRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Component
@RequiredArgsConstructor
@Slf4j
public class ChatStreamHandler {

    private final ChatModel chatModel;
    private final ChatMessageRepository chatMessageRepository;
    private final CitationMapper citationMapper;

    public SseEmitter stream(
            UUID sessionId,
            ChatMessageResponse savedUserMessage,
            List<CitationDto> citations,
            String systemPrompt,
            String userPrompt
    ) {

        SseEmitter emitter =
                new SseEmitter(RagSettings.STREAM_TIMEOUT_MS);

        StringBuilder fullReply = new StringBuilder();

        try {
            // Send the saved user message first
            emitter.send(
                    SseEmitter.event()
                            .name("user_message")
                            .data(savedUserMessage)
            );

            // Generate and stream the assistant response
            ChatClient.builder(chatModel)
                    .build()
                    .prompt()
                    .system(systemPrompt)
                    .user(userPrompt)
                    .stream()
                    .content()
                    .doOnNext(token ->
                            appendToken(emitter, fullReply, token)
                    )
                    .doOnError(error -> {
                        log.error("Chat stream error", error);
                        emitter.completeWithError(error);
                    })
                    .doOnComplete(() ->
                            completeStream(
                                    emitter,
                                    sessionId,
                                    fullReply,
                                    citations
                            )
                    )
                    .subscribe();

        } catch (Exception ex) {
            log.error("Could not start chat stream", ex);
            emitter.completeWithError(ex);
        }

        return emitter;
    }

    private void appendToken(
            SseEmitter emitter,
            StringBuilder fullReply,
            String token
    ) {
        try {
            fullReply.append(token);

            emitter.send(
                    SseEmitter.event()
                            .name("token")
                            .data(token, MediaType.TEXT_PLAIN)
            );

        } catch (Exception ex) {
            log.error("Could not send chat token", ex);
            throw new RuntimeException(ex);
        }
    }

    private void completeStream(
            SseEmitter emitter,
            UUID sessionId,
            StringBuilder fullReply,
            List<CitationDto> citations
    ) {
        try {
            // Save the assistant response
            ChatMessage assistantMessage = ChatMessage.builder()
                    .sessionId(sessionId)
                    .role(MessageRole.ASSISTANT)
                    .content(fullReply.toString())
                    .citations(citationMapper.toJson(citations))
                    .createdAt(Instant.now())
                    .build();

            ChatMessage savedMessage =
                    chatMessageRepository.save(assistantMessage);

            // Send the completed assistant message
            ChatMessageResponse response = new ChatMessageResponse(
                    savedMessage.getId(),
                    savedMessage.getRole(),
                    savedMessage.getContent(),
                    citations,
                    savedMessage.getCreatedAt()
            );

            emitter.send(
                    SseEmitter.event()
                            .name("assistant_message")
                            .data(response)
            );

            emitter.complete();

        } catch (Exception ex) {
            log.error("Could not complete chat stream", ex);
            emitter.completeWithError(ex);
        }
    }
}