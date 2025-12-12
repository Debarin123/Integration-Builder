package com.cloudeagle.integration.controller;

import com.cloudeagle.integration.model.User;
import com.cloudeagle.integration.repository.UserRepository;
import com.cloudeagle.integration.service.UserSyncService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    
    private final UserRepository userRepository;
    private final UserSyncService userSyncService;
    
    @PostMapping("/sync/{integrationName}")
    public ResponseEntity<String> syncUsers(@PathVariable String integrationName) {
        try {
            userSyncService.syncUsers(integrationName);
            return ResponseEntity.ok("User sync completed successfully for integration: " + integrationName);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                .body("Sync failed: " + e.getMessage());
        }
    }
    
    @GetMapping("/integration/{integrationId}")
    public ResponseEntity<List<User>> getUsersByIntegration(@PathVariable String integrationId) {
        return ResponseEntity.ok(userRepository.findByIntegrationId(integrationId));
    }
    
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}

