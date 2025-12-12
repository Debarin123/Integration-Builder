package com.cloudeagle.integration.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "field_mappings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FieldMapping {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "endpoint_id", nullable = false)
    private ApiEndpoint endpoint;
    
    @Column(nullable = false)
    private String apiField; // e.g., "uri" from Calendly
    
    @Column(nullable = false)
    private String internalField; // e.g., "userId"
    
    private String dataType; // STRING, INTEGER, DATE, etc.
    private String transformation; // Optional transformation logic
}

