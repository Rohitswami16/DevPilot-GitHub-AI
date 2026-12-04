
package devPilot.backend.services.indexing;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;

import org.springframework.ai.document.Document;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import devPilot.backend.services.ai.RagSettings;
@Component
public class CodeChunker {

    private final TokenTextSplitter splitter;
    private final CodeFileFilter fileFilter;

    public CodeChunker(
            @Value("${app.indexing.chunk-size:800}") int chunkSize,
            CodeFileFilter fileFilter
    ) {
        // Approximately 4 characters per token is a reasonable
        // starting estimate for source code.
        int chunkTokens = Math.max(50, chunkSize / 4);

        this.splitter = TokenTextSplitter.builder()
                .withChunkSize(chunkTokens)
                .build();

        this.fileFilter = fileFilter;
    }

    /**
     * Splits a source file into smaller Document chunks.
     */
    public List<Document> chunkFile(
            String repoId,
            String filePath,
            String content
    ) {
        if (content == null || content.isBlank()) {
            return List.of();
        }

        String language = fileFilter.detectLanguage(filePath);

        String header = "// File: " + filePath + "\n";

        Document source = new Document(
                header + content,
                baseMetadata(repoId, filePath, language)
        );

        List<Document> split = splitter.apply(List.of(source));

        return IntStream.range(0, split.size())
                .mapToObj(i -> withChunkIndex(
                        split.get(i),
                        repoId,
                        filePath,
                        language,
                        i
                ))
                .toList();
    }

    /**
     * Creates common metadata for each source file.
     */
    private static Map<String, Object> baseMetadata(
            String repoId,
            String filePath,
            String language
    ) {
        Map<String, Object> metadata = new HashMap<>();

        metadata.put(RagSettings.METADATA_REPO_ID, repoId);
        metadata.put("filePath", filePath);
        metadata.put("language", language);

        return metadata;
    }

    /**
     * Adds chunk-specific metadata to each Document.
     */
    private Document withChunkIndex(
            Document document,
            String repoId,
            String filePath,
            String language,
            int chunkIndex
    ) {
        Map<String, Object> metadata = new HashMap<>(
                document.getMetadata()
        );

        metadata.put(RagSettings.METADATA_REPO_ID, repoId);
        metadata.put("filePath", filePath);
        metadata.put("language", language);
        metadata.put("chunkIndex", chunkIndex);

        return new Document(document.getText(), metadata);
    }
}
