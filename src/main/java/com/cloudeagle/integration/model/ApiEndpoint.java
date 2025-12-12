package com.cloudeagle.integration.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Entity
@Table(name = "api_endpoints")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApiEndpoint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "integration_config_id", nullable = false)
    private IntegrationConfig integrationConfig;
    
    @Column(nullable = false)
    private String name; // e.g., "List Users"
    
    @Column(nullable = false)
    private String httpMethod; // GET, POST, etc.
    
    @Column(nullable = false)
    private String path; // e.g., "/users"
    
    @Column(columnDefinition = "TEXT")
    private String requestBody; // JSON template if POST/PUT
    
    @Column(columnDefinition = "TEXT")
    private String responseMapping; // JSON path mappings
    
    @OneToMany(mappedBy = "endpoint", cascade = CascadeType.ALL)
    private List<FieldMapping> fieldMappings;
    
    private Boolean supportsPagination;
    private String paginationType; // OFFSET, CURSOR, PAGE
    private String paginationConfig; // JSON config
}

