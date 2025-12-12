package com.cloudeagle.integration.service;

import com.cloudeagle.integration.model.*;
import com.cloudeagle.integration.repository.IntegrationConfigRepository;
import com.cloudeagle.integration.repository.UserRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserSyncService {
    
    private final ApiClientService apiClientService;
    private final IntegrationConfigRepository integrationConfigRepository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper;
    
    @Transactional
    public void syncUsers(String integrationName) {
        log.info("Starting user sync for integration: {}", integrationName);
        
        IntegrationConfig config = integrationConfigRepository.findByName(integrationName)
            .orElseThrow(() -> new RuntimeException("Integration not found: " + integrationName));
        
        // Find the users endpoint
        ApiEndpoint usersEndpoint = config.getEndpoints().stream()
            .filter(e -> e.getName().equalsIgnoreCase("List Users") || 
                        e.getPath().contains("users") ||
                        e.getName().toLowerCase().contains("user"))
            .findFirst()
            .orElseThrow(() -> new RuntimeException("Users endpoint not configured for integration: " + integrationName));
        
        // Fetch all users with pagination
        List<JsonNode> users = apiClientService.fetchAllPages(
            config, 
            usersEndpoint, 
            null, 
            null
        );
        
        log.info("Fetched {} users from {}", users.size(), integrationName);
        
        // Process and store each user
        int successCount = 0;
        int errorCount = 0;
        for (JsonNode userNode : users) {
            try {
                processAndStoreUser(config, usersEndpoint, userNode);
                successCount++;
            } catch (Exception e) {
                log.error("Error processing user: {}", userNode, e);
                errorCount++;
            }
        }
        
        log.info("Completed user sync for integration: {}. Success: {}, Errors: {}", 
                integrationName, successCount, errorCount);
    }
    
    private void processAndStoreUser(IntegrationConfig config, ApiEndpoint endpoint, JsonNode userNode) {
        // Extract external ID
        String externalId = extractExternalId(userNode, endpoint);
        
        // Check if user already exists
        User existingUser = userRepository.findByIntegrationId(config.getName())
            .stream()
            .filter(u -> u.getExternalId().equals(externalId))
            .findFirst()
            .orElse(null);
        
        // Map fields according to field mappings
        Map<String, String> mappedData = mapFields(userNode, endpoint);
        
        User user;
        if (existingUser != null) {
            user = existingUser;
            user.setLastSyncedAt(LocalDateTime.now());
        } else {
            user = new User();
            user.setIntegrationId(config.getName());
            user.setExternalId(externalId);
        }
        
        // Set mapped fields
        user.setEmail(mappedData.get("email"));
        user.setName(mappedData.get("name"));
        user.setRawData(userNode.toString());
        
        try {
            user.setMappedData(objectMapper.writeValueAsString(mappedData));
        } catch (Exception e) {
            log.warn("Error serializing mapped data", e);
            user.setMappedData(mappedData.toString());
        }
        
        userRepository.save(user);
    }
    
    private String extractExternalId(JsonNode userNode, ApiEndpoint endpoint) {
        // Try common ID fields
        if (userNode.has("uri")) {
            // Calendly uses URI format: "https://api.calendly.com/users/ABC123"
            String uri = userNode.get("uri").asText();
            return uri.substring(uri.lastIndexOf('/') + 1);
        } else if (userNode.has("id")) {
            return userNode.get("id").asText();
        } else if (userNode.has("uuid")) {
            return userNode.get("uuid").asText();
        } else if (userNode.has("user_id")) {
            return userNode.get("user_id").asText();
        }
        throw new RuntimeException("Could not extract external ID from user data: " + userNode.toString());
    }
    
    private Map<String, String> mapFields(JsonNode userNode, ApiEndpoint endpoint) {
        Map<String, String> mappedData = new HashMap<>();
        
        if (endpoint.getFieldMappings() != null && !endpoint.getFieldMappings().isEmpty()) {
            for (FieldMapping mapping : endpoint.getFieldMappings()) {
                String apiField = mapping.getApiField();
                String value = extractFieldValue(userNode, apiField);
                mappedData.put(mapping.getInternalField(), value);
            }
        } else {
            // Default mapping if no field mappings configured
            if (userNode.has("email")) {
                mappedData.put("email", userNode.get("email").asText());
            }
            if (userNode.has("name")) {
                mappedData.put("name", userNode.get("name").asText());
            }
        }
        
        return mappedData;
    }
    
    private String extractFieldValue(JsonNode node, String fieldPath) {
        // Support nested field paths like "user.email"
        String[] parts = fieldPath.split("\\.");
        JsonNode current = node;
        
        for (String part : parts) {
            if (current == null || !current.has(part)) {
                return null;
            }
            current = current.get(part);
        }
        
        if (current != null && !current.isNull()) {
            return current.asText();
        }
        return null;
    }
}

