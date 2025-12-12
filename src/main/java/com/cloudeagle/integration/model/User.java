package com.cloudeagle.integration.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "users", indexes = {
    @Index(name = "idx_integration_user", columnList = "integrationId,externalId")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String integrationId; // e.g., "calendly"
    
    @Column(nullable = false)
    private String externalId; // User ID from external system
    
    @Column(columnDefinition = "TEXT")
    private String email;
    
    @Column(columnDefinition = "TEXT")
    private String name;
    
    @Column(columnDefinition = "TEXT")
    private String rawData; // Full JSON response stored as string
    
    @Column(columnDefinition = "TEXT")
    private String mappedData; // Mapped fields as JSON
    
    private LocalDateTime lastSyncedAt;
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        lastSyncedAt = LocalDateTime.now();
    }
}

