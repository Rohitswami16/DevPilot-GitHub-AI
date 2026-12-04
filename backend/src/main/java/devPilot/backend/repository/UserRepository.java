package devPilot.backend.repository;
import java.util.UUID;
import java.util.Optional;
import org.springframework.data.jpa.repository.*;
import devPilot.backend.entity.User;


public interface UserRepository extends JpaRepository<User,UUID>{

    Optional<User> findByGithubId(Long githubId);
}
