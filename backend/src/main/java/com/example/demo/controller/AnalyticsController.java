package com.example.demo.controller;

import com.example.demo.dto.MetricDto;
import com.example.demo.service.OptimizationService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "http://localhost:3000")
public class AnalyticsController {

    private final OptimizationService optimizationService;

    public AnalyticsController(OptimizationService optimizationService) {
        this.optimizationService = optimizationService;
    }

    @GetMapping("/efficiency")
    @PreAuthorize("hasRole('DISPATCH_MANAGER') or hasRole('PLATFORM_ADMIN')")
    public Double getEfficiency() {
        return optimizationService.getAverageEfficiencyScore();
    }

    @PostMapping("/tasks/{id}/finalize")
    @PreAuthorize("hasRole('DISPATCH_MANAGER')")
    public String finalizeTask(
            @PathVariable Long id,
            @RequestBody MetricDto dto) {

        optimizationService.finalizeTaskMetrics(id, dto);
        return "Metrics saved successfully";
    }
}