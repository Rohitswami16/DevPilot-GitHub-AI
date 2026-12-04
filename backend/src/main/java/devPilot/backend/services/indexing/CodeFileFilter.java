
package devPilot.backend.services.indexing;

import java.util.Locale;
import java.util.Set;

import org.springframework.stereotype.Component;

@Component
public class CodeFileFilter {

    private static final Set<String> SKIP_DIR_PARTS = Set.of(
            "node_modules",
            "dist",
            "build",
            "target",
            ".next",
            "vendor",
            "__pycache__",
            ".idea",
            ".vscode",
            "coverage",
            "out"
    );

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            "java", "kt", "kts", "scala",
            "ts", "tsx", "js", "jsx", "mjs", "cjs",
            "py", "go", "rs", "rb", "php",
            "c", "h", "cpp", "hpp", "cs",
            "swift",
            "yml", "yaml", "json", "toml", "xml",
            "properties", "gradle", "sql",
            "sh", "bash", "zsh",
            "dockerfile", "makefile",
            "html", "css", "scss", "sass",
            "vue", "svelte",
            "md", "txt", "mdx"
    );

    private static final Set<String> SKIP_FILENAMES = Set.of(
            "package-lock.json",
            "yarn.lock",
            "pnpm-lock.yaml",
            "composer.lock",
            "cargo.lock",
            "poetry.lock"
    );

    /**
     * Checks whether a repository path belongs to a skipped directory.
     */
    public boolean isSkippable(String filePath) {

        if (filePath == null || filePath.isBlank()) {
            return true;
        }

        String normalizedPath = filePath.replace('\\', '/');
        String[] pathParts = normalizedPath.split("/");

        for (String part : pathParts) {
            if (SKIP_DIR_PARTS.contains(part.toLowerCase(Locale.ROOT))) {
                return true;
            }
        }

        return false;
    }

    /**
     * Checks whether a file has an allowed extension.
     */
    public boolean isAllowedFile(String filePath) {

        if (filePath == null || filePath.isBlank()) {
            return false;
        }

        String normalizedPath = filePath.replace('\\', '/');

        String fileName = normalizedPath.substring(
                normalizedPath.lastIndexOf('/') + 1
        ).toLowerCase(Locale.ROOT);

        int lastDot = fileName.lastIndexOf('.');

        if (lastDot >= 0) {
            String extension = fileName.substring(lastDot + 1);
            return ALLOWED_EXTENSIONS.contains(extension);
        }

        return ALLOWED_EXTENSIONS.contains(fileName);
    }

    /**
     * Checks whether a file should be included in indexing.
     */
    public boolean shouldIndex(String filePath) {
        if (filePath == null || filePath.isBlank()) {
            return false;
        }

        String normalizedPath = filePath.replace('\\', '/');
        String fileName = normalizedPath.substring(
                normalizedPath.lastIndexOf('/') + 1
        ).toLowerCase(Locale.ROOT);

        if (SKIP_FILENAMES.contains(fileName)) {
            return false;
        }

        if (fileName.startsWith(".")) {
            return false;
        }

        return !isSkippable(normalizedPath)
                && isAllowedFile(normalizedPath);
    }

    /**
     * Checks whether a file is eligible for indexing,
     * including its maximum allowed size.
     */
    public boolean isEligible(
            String path,
            long sizeBytes,
            long maxFileBytes
    ) {
        if (path == null || path.isBlank()) {
            return false;
        }

        if (sizeBytes < 0 || maxFileBytes < 0 || sizeBytes > maxFileBytes) {
            return false;
        }

        return shouldIndex(path);
    }

    /**
     * Detects the language or file type from the repository path.
     */
    public String detectLanguage(String path) {

        if (path == null || path.isBlank()) {
            return "text";
        }

        String normalizedPath = path.replace('\\', '/').toLowerCase(Locale.ROOT);

        String fileName = normalizedPath.substring(
                normalizedPath.lastIndexOf('/') + 1
        );

        if ("dockerfile".equals(fileName)) {
            return "dockerfile";
        }

        if ("makefile".equals(fileName)) {
            return "makefile";
        }

        int dot = fileName.lastIndexOf('.');

        if (dot <= 0 || dot == fileName.length() - 1) {
            return "text";
        }

        return fileName.substring(dot + 1);
    }
}
