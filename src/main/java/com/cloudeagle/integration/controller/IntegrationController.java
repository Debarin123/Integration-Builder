package com.cloudeagle.integration.controller;

import com.cloudeagle.integration.model.IntegrationConfig;
import com.cloudeagle.integration.service.IntegrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/integrations")
@RequiredArgsConstructor
public class IntegrationController {
    
    private final IntegrationService integrationService;
    
    @PostMapping
    public ResponseEntity<IntegrationConfig> createIntegration(@RequestBody IntegrationConfig config) {
        try {
            IntegrationConfig saved = integrationService.createIntegration(config);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<IntegrationConfig>> getAllIntegrations() {
        return ResponseEntity.ok(integrationService.getAllIntegrations());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<IntegrationConfig> getIntegration(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(integrationService.getIntegrationById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/name/{name}")
    public ResponseEntity<IntegrationConfig> getIntegrationByName(@PathVariable String name) {
        try {
            return ResponseEntity.ok(integrationService.getIntegrationByName(name));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<IntegrationConfig> updateIntegration(
            @PathVariable Long id, 
            @RequestBody IntegrationConfig config) {
        try {
            return ResponseEntity.ok(integrationService.updateIntegration(id, config));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIntegration(@PathVariable Long id) {
        try {
            integrationService.deleteIntegration(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}

