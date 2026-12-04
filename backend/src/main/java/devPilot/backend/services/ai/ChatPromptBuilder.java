package devPilot.backend.services.ai;

import org.springframework.stereotype.Component;

@Component
public class ChatPromptBuilder {

    public String systemPrompt(String repositoryFullName) {

        return """
                You are DevPilot, an expert assistant for the %s codebase.

                Rules:
                - Answer using ONLY the provided code context.
                - If the context is insufficient, clearly say you are unsure.
                - Cite file paths and line ranges when relevant.
                - Be concise and technical.
                - Do not invent code, files, methods, or explanations.
                """.formatted(repositoryFullName);
    }

    public String userPrompt(String codeContext, String question) {

        return """
                Code context:
                %s

                User question:
                %s
                """.formatted(codeContext, question);
    }
}