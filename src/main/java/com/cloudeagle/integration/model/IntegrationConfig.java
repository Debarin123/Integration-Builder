package com.cloudeagle.integration.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "integration_configs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class IntegrationConfig {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String name; // e.g., "Calendly"
    
    @Column(nullable = false)
    private String baseUrl; // e.g., "https://api.calendly.com"
    
    @Enumerated(EnumType.STRING)
    private AuthType authType; // OAUTH2, API_KEY, BEARER_TOKEN
    
    @Column(columnDefinition = "TEXT")
    private String authConfig; // JSON string with auth details
    
    @OneToMany(mappedBy = "integrationConfig", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<ApiEndpoint> endpoints;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum AuthType {
        OAUTH2, API_KEY, BEARER_TOKEN, BASIC_AUTH
    }
}

