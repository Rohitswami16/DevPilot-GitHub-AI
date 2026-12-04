
package devPilot.backend.config;

import java.time.Duration;
import java.util.concurrent.Executor;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.ReactorClientHttpRequestFactory;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.web.client.RestClient;

@Configuration
@EnableAsync
public class AppConfig {

    @Bean
    RestClient.Builder restClientBuilder() {

        ReactorClientHttpRequestFactory requestFactory =
                new ReactorClientHttpRequestFactory();

        requestFactory.setReadTimeout(Duration.ofMinutes(2));

        return RestClient.builder()
                .requestFactory(requestFactory);
    }

    @Bean(name = "indexingExecutor")
    Executor indexingExecutor() {

        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();

        executor.setCorePoolSize(1);
        executor.setMaxPoolSize(1);
        executor.setQueueCapacity(10);
        executor.setThreadNamePrefix("index-");

        executor.initialize();

        return executor;
    }
}
