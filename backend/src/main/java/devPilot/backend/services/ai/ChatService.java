package devPilot.backend.services.ai;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import devPilot.backend.dto.ChatMessageResponse;
import devPilot.backend.dto.ChatSessionResponse;
import devPilot.backend.dto.CreateChatSessionRequest;
import devPilot.backend.entity.ChatMessage;
import devPilot.backend.entity.ChatSession;
import devPilot.backend.entity.IndexStatus;
import devPilot.backend.entity.MessageRole;
import devPilot.backend.exceptions.NotFoundException;
import devPilot.backend.repository.ChatMessageRepository;
import devPilot.backend.repository.ChatSessionRepository;
import devPilot.backend.services.RepoService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final ChatSessionRepository chatSessionRepository;
    private final ChatMessageRepository chatMessageRepository;
    private final RepoService repoService;
    private final CodeContextRetriever codeContextRetriever;
    private final ChatPromptBuilder chatPromptBuilder;
    private final ChatStreamHandler chatStreamHandler;
    private final CitationMapper citationMapper;

    @Transactional
    public ChatSessionResponse createSession(
            UUID userId,
            CreateChatSessionRequest request
    ) {
        var repo = repoService.requireOwned(
                request.repositoryId(),
                userId
        );

        if (repo.getIndexStatus() != IndexStatus.READY) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Repository must be indexed before chatting"
            );
        }

        String title = request.title() != null
                && !request.title().isBlank()
                ? request.title()
                : "Chat with " + repo.getFullName();

        ChatSession session = ChatSession.builder()
                .userId(userId)
                .repositoryId(repo.getId())
                .title(title)
                .build();

        session = chatSessionRepository.save(session);

        return toSessionResponse(session);
    }

    @Transactional(readOnly = true)
    public List<ChatSessionResponse> listSessions(
            UUID userId,
            UUID repositoryId
    ) {
        // Verify that the repository belongs to the current user
        repoService.requireOwned(repositoryId, userId);

        return chatSessionRepository
                .findByUserIdAndRepositoryIdOrderByCreatedAtDesc(
                        userId,
                        repositoryId
                )
                .stream()
                .map(this::toSessionResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ChatMessageResponse> getMessages(
            UUID userId,
            UUID sessionId
    ) {
        ChatSession session = requireSession(userId, sessionId);

        return chatMessageRepository
                .findBySessionIdOrderByCreatedAtAsc(session.getId())
                .stream()
                .map(this::toMessageResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ChatSession requireSession(
            UUID userId,
            UUID sessionId
    ) {
        return chatSessionRepository
                .findByIdAndUserId(sessionId, userId)
                .orElseThrow(()
                        -> new NotFoundException("Chat session not found")
                );
    }

    @Transactional
    public SseEmitter streamReply(
            UUID userId,
            UUID sessionId,
            String userContent
    ) {
        // 1. Ensure the session exists and the repository is indexed
        ChatSession session = requireSession(userId, sessionId);

        var repo = repoService.requireOwned(
                session.getRepositoryId(),
                userId
        );

        if (repo.getIndexStatus() != IndexStatus.READY) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Repository is not ready for chat"
            );
        }

        // 2. Persist the user's message
        ChatMessage userMessage = chatMessageRepository.save(
                ChatMessage.builder()
                        .sessionId(session.getId())
                        .role(MessageRole.USER)
                        .content(userContent)
                        .build()
        );

        // 3. Retrieve relevant code chunks
        var retrievedContext = codeContextRetriever.retrieve(
                repo.getId(),
                userContent
        );

        // 4. Build LLM prompts
        String systemPrompt = chatPromptBuilder.systemPrompt(
                repo.getFullName()
        );

        String userPrompt = chatPromptBuilder.userPrompt(
                retrievedContext.contextText(),
                userContent
        );

        // 5. Stream the AI response to the client
        return chatStreamHandler.stream(
                session.getId(),
                toMessageResponse(userMessage),
                retrievedContext.citations(),
                systemPrompt,
                userPrompt
        );
    }

    private ChatSessionResponse toSessionResponse(
            ChatSession session
    ) {
        return new ChatSessionResponse(
                session.getId(),
                session.getRepositoryId(),
                session.getTitle(),
                session.getCreatedAt()
        );
    }

    private ChatMessageResponse toMessageResponse(
            ChatMessage message
    ) {
        return new ChatMessageResponse(
                message.getId(),
                message.getRole(),
                message.getContent(),
                citationMapper.fromJson(message.getCitations()),
                message.getCreatedAt()
        );
    }
}
