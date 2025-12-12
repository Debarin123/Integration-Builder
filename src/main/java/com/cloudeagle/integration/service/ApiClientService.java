package com.cloudeagle.integration.service;

import com.cloudeagle.integration.model.IntegrationConfig;
import com.cloudeagle.integration.model.ApiEndpoint;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.*;

@Slf4j
@Service
@RequiredArgsConstructor
public class ApiClientService {
    
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;
    
    /**
     * Generic method to call any external API
     */
    public JsonNode callExternalApi(IntegrationConfig config, ApiEndpoint endpoint, 
                                    Map<String, String> pathParams, 
                                    Map<String, String> queryParams) {
        try {
            String url = buildUrl(config.getBaseUrl(), endpoint.getPath(), pathParams, queryParams);
            
            HttpHeaders headers = buildHeaders(config);
            HttpEntity<String> entity = new HttpEntity<>(endpoint.getRequestBody(), headers);
            
            log.info("Calling API: {} {}", endpoint.getHttpMethod(), url);
            
            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.valueOf(endpoint.getHttpMethod()),
                entity,
                String.class
            );
            
            if (response.getStatusCode().is2xxSuccessful()) {
                return objectMapper.readTree(response.getBody());
            } else {
                log.error("API call failed with status: {}", response.getStatusCode());
                throw new RuntimeException("API call failed: " + response.getStatusCode());
            }
            
        } catch (Exception e) {
            log.error("Error calling external API", e);
            throw new RuntimeException("Failed to call external API", e);
        }
    }
    
    /**
     * Handle pagination for API responses
     */
    public List<JsonNode> fetchAllPages(IntegrationConfig config, ApiEndpoint endpoint,
                                       Map<String, String> pathParams,
                                       Map<String, String> queryParams) {
        List<JsonNode> allResults = new ArrayList<>();
        boolean hasMore = true;
        int page = 1;
        int offset = 0;
        String cursor = null;
        
        while (hasMore) {
            Map<String, String> currentQueryParams = new HashMap<>(queryParams != null ? queryParams : new HashMap<>());
            
            // Handle different pagination types
            if (endpoint.getSupportsPagination() != null && endpoint.getSupportsPagination()) {
                switch (endpoint.getPaginationType()) {
                    case "PAGE":
                        currentQueryParams.put("page", String.valueOf(page));
                        break;
                    case "OFFSET":
                        currentQueryParams.put("offset", String.valueOf(offset));
                        currentQueryParams.put("count", "100");
                        break;
                    case "CURSOR":
                        if (cursor != null) {
                            currentQueryParams.put("page_token", cursor);
                        }
                        currentQueryParams.put("count", "100");
                        break;
                }
            }
            
            try {
                JsonNode response = callExternalApi(config, endpoint, pathParams, currentQueryParams);
                JsonNode items = extractItems(response, endpoint);
                
                if (items != null && items.isArray() && items.size() > 0) {
                    items.forEach(allResults::add);
                    
                    // Check if there are more pages
                    cursor = extractNextCursor(response, endpoint);
                    hasMore = (cursor != null && !cursor.isEmpty());
                    page++;
                    offset += items.size();
                } else {
                    hasMore = false;
                }
            } catch (Exception e) {
                log.error("Error fetching page", e);
                hasMore = false;
            }
        }
        
        return allResults;
    }
    
    private String buildUrl(String baseUrl, String path, 
                           Map<String, String> pathParams,
                           Map<String, String> queryParams) {
        String fullPath = path;
        
        // Replace path parameters
        if (pathParams != null) {
            for (Map.Entry<String, String> param : pathParams.entrySet()) {
                fullPath = fullPath.replace("{" + param.getKey() + "}", param.getValue());
            }
        }
        
        UriComponentsBuilder builder = UriComponentsBuilder.fromHttpUrl(baseUrl + fullPath);
        
        // Add query parameters
        if (queryParams != null) {
            queryParams.forEach(builder::queryParam);
        }
        
        return builder.toUriString();
    }
    
    private HttpHeaders buildHeaders(IntegrationConfig config) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));
        
        // Add authentication based on auth type
        try {
            if (config.getAuthConfig() != null && !config.getAuthConfig().isEmpty()) {
                Map<String, String> authConfig = objectMapper.readValue(
                    config.getAuthConfig(), 
                    objectMapper.getTypeFactory().constructMapType(Map.class, String.class, String.class)
                );
                
                switch (config.getAuthType()) {
                    case BEARER_TOKEN:
                        headers.setBearerAuth(authConfig.get("token"));
                        break;
                    case API_KEY:
                        String headerName = authConfig.getOrDefault("headerName", "X-API-Key");
                        headers.set(headerName, authConfig.get("apiKey"));
                        break;
                    case OAUTH2:
                        // OAuth2 token handling
                        headers.setBearerAuth(authConfig.get("accessToken"));
                        break;
                    case BASIC_AUTH:
                        String username = authConfig.get("username");
                        String password = authConfig.get("password");
                        String auth = username + ":" + password;
                        String encodedAuth = Base64.getEncoder().encodeToString(auth.getBytes());
                        headers.set("Authorization", "Basic " + encodedAuth);
                        break;
                }
            }
        } catch (Exception e) {
            log.error("Error building auth headers", e);
        }
        
        return headers;
    }
    
    private JsonNode extractItems(JsonNode response, ApiEndpoint endpoint) {
        // Try common response structures
        if (response.has("collection")) {
            return response.get("collection");
        } else if (response.has("data")) {
            return response.get("data");
        } else if (response.has("items")) {
            return response.get("items");
        } else if (response.has("results")) {
            return response.get("results");
        } else if (response.isArray()) {
            return response;
        }
        return null;
    }
    
    private String extractNextCursor(JsonNode response, ApiEndpoint endpoint) {
        // Check for pagination indicators
        if (response.has("pagination")) {
            JsonNode pagination = response.get("pagination");
            if (pagination.has("next_page_token")) {
                JsonNode nextToken = pagination.get("next_page_token");
                if (nextToken != null && !nextToken.isNull()) {
                    return nextToken.asText();
                }
            }
            if (pagination.has("next_page")) {
                JsonNode nextPage = pagination.get("next_page");
                if (nextPage != null && !nextPage.isNull()) {
                    return nextPage.asText();
                }
            }
        }
        // Calendly specific
        if (response.has("pagination") && response.get("pagination").has("next_page_token")) {
            JsonNode nextToken = response.get("pagination").get("next_page_token");
            if (nextToken != null && !nextToken.isNull() && !nextToken.asText().isEmpty()) {
                return nextToken.asText();
            }
        }
        return null;
    }
}

