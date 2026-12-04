
package devPilot.backend.services;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import devPilot.backend.dto.IndexStatusResponse;
import devPilot.backend.dto.RepositoryResponse;
import devPilot.backend.entity.Repository;
import devPilot.backend.entity.User;
import devPilot.backend.exceptions.NotFoundException;
import devPilot.backend.repository.RepositoryRepository;
import devPilot.backend.services.github.GitHubApiClient;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RepoService {

    private final RepositoryRepository repositoryRepository;
    private final UserService userService;
    private final GitHubApiClient gitHubApiClient;

    @Transactional
    public List<RepositoryResponse> syncAndListRepo(UUID userId) {

        // Step 1: Get authenticated user's GitHub access token
        User user = userService.requiredById(userId);
        String token = userService.decryptAccessToken(user);

        // Step 2: Identify authenticated GitHub account
        String authenticatedLogin =
                gitHubApiClient.getAuthenticatedUserLogin(token);

        // Step 3: Fetch repositories from GitHub
        List<Map<String, Object>> remoteRepos =
                gitHubApiClient.listUserRepos(token);

        List<Repository> saved = new ArrayList<>();

        // Step 4: Process only repositories owned by authenticated user
        for (Map<String, Object> remote : remoteRepos) {

            Object ownerObj = remote.get("owner");

            if (!(ownerObj instanceof Map<?, ?> ownerMap)) {
                continue;
            }

            Object ownerLogin = ownerMap.get("login");

            if (ownerLogin == null ||
                    !authenticatedLogin.equalsIgnoreCase(
                            String.valueOf(ownerLogin))) {
                continue;
            }

            Long githubRepoId = toLong(remote.get("id"));

            if (githubRepoId == null) {
                continue;
            }

            // Find existing repository or create a new one
            Repository repo = repositoryRepository
                    .findByUserIdAndGithubRepoId(userId, githubRepoId)
                    .orElseGet(Repository::new);

            // Extract repository information
            String fullName = String.valueOf(remote.get("full_name"));
            String[] parts = fullName.split("/", 2);

            repo.setUserId(userId);
            repo.setGithubRepoId(githubRepoId);

            repo.setOwner(String.valueOf(ownerLogin));

            repo.setName(
                    parts.length > 1
                            ? parts[1]
                            : String.valueOf(remote.get("name"))
            );

            repo.setFullName(fullName);

            repo.setPrivate(Boolean.TRUE.equals(remote.get("private")));

            repo.setDefaultBranch(
                    remote.get("default_branch") != null
                            ? String.valueOf(remote.get("default_branch"))
                            : "main"
            );

            repo.setLanguage(
                    remote.get("language") != null
                            ? String.valueOf(remote.get("language"))
                            : null
            );

            repo.setHtmlUrl(
                    remote.get("html_url") != null
                            ? String.valueOf(remote.get("html_url"))
                            : null
            );

            repo.setDescription(
                    remote.get("description") != null
                            ? String.valueOf(remote.get("description"))
                            : null
            );

            // Save repository
            saved.add(repositoryRepository.save(repo));
        }

        // Step 5: Convert saved entities into DTOs
        return saved.stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<RepositoryResponse> listStored(UUID userId) {
        return repositoryRepository
                .findByUserIdOrderByFullNameAsc(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public RepositoryResponse toResponse(Repository repository) {

        return new RepositoryResponse(
                repository.getId(),
                repository.getGithubRepoId(),
                repository.getOwner(),
                repository.getName(),
                repository.getFullName(),
                repository.isPrivate(),
                repository.getDefaultBranch(),
                repository.getLanguage(),
                repository.getHtmlUrl(),
                repository.getDescription(),
                repository.getIndexStatus(),
                repository.getIndexedAt(),
                repository.getChunkCount(),
                repository.getFilesTotal(),
                repository.getFileProcessed(),
                repository.getErrorMessage()
        );
    }

    @Transactional(readOnly = true)
    public Repository requireOwned(UUID repoId, UUID userId) {
        return repositoryRepository.findByIdAndUserId(repoId, userId)
                .orElseThrow(() ->
                        new NotFoundException("Repository not found"));
    }

    @Transactional(readOnly = true)
    public IndexStatusResponse status(UUID repoId, UUID userId) {

        Repository repo = requireOwned(repoId, userId);

        return new IndexStatusResponse(
                repo.getId(),
                repo.getIndexStatus(),
                repo.getFilesTotal(),
                repo.getFileProcessed(),
                repo.getChunkCount(),
                repo.getIndexedAt(),
                repo.getErrorMessage()
        );
    }

    private static Long toLong(Object value) {

        if (value == null) {
            return null;
        }

        if (value instanceof Number number) {
            return number.longValue();
        }

        return Long.parseLong(String.valueOf(value));
    }
}
