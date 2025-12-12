package com.cloudeagle.integration.repository;

import com.cloudeagle.integration.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    List<User> findByIntegrationId(String integrationId);
    boolean existsByIntegrationIdAndExternalId(String integrationId, String externalId);
}

