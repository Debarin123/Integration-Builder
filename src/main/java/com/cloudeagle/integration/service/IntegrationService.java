package com.cloudeagle.integration.service;

import com.cloudeagle.integration.model.IntegrationConfig;
import com.cloudeagle.integration.repository.IntegrationConfigRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class IntegrationService {
    
    private final IntegrationConfigRepository integrationConfigRepository;
    
    public IntegrationConfig createIntegration(IntegrationConfig config) {
        log.info("Creating integration: {}", config.getName());
        return integrationConfigRepository.save(config);
    }
    
    public List<IntegrationConfig> getAllIntegrations() {
        return integrationConfigRepository.findAll();
    }
    
    public IntegrationConfig getIntegrationById(Long id) {
        return integrationConfigRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Integration not found with id: " + id));
    }
    
    public IntegrationConfig getIntegrationByName(String name) {
        return integrationConfigRepository.findByName(name)
            .orElseThrow(() -> new RuntimeException("Integration not found: " + name));
    }
    
    public IntegrationConfig updateIntegration(Long id, IntegrationConfig config) {
        if (!integrationConfigRepository.existsById(id)) {
            throw new RuntimeException("Integration not found with id: " + id);
        }
        config.setId(id);
        return integrationConfigRepository.save(config);
    }
    
    public void deleteIntegration(Long id) {
        if (!integrationConfigRepository.existsById(id)) {
            throw new RuntimeException("Integration not found with id: " + id);
        }
        integrationConfigRepository.deleteById(id);
    }
}

