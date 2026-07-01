package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.MetricDto;
import com.example.demo.entity.RouteMetric;
import com.example.demo.repository.RouteMetricRepository;

@Service
public class OptimizationService {

    @Autowired
    private RouteMetricRepository routeMetricRepository;

    public OptimizationService() {
    }

    public RouteMetric saveMetric(MetricDto dto) {

        RouteMetric metric = new RouteMetric();

        metric.setDistance(dto.getDistance());
        metric.setEstimatedTime(dto.getEstimatedTime());
        metric.setActualTime(dto.getActualTime());
        metric.setFuelConsumption(dto.getFuelConsumption());
        metric.setEfficiencyScore(dto.getEfficiencyScore());

        return routeMetricRepository.save(metric);
    }

    public List<RouteMetric> getAllMetrics() {
        return routeMetricRepository.findAll();
    }

    public Double getAverageEfficiencyScore() {

        Double score = routeMetricRepository.getAverageEfficiencyScore();

        return score == null ? 0.0 : score;
    }

    public RouteMetric getMetricById(Long id) {

        return routeMetricRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Route metric not found"));
    }

    public void deleteMetric(Long id) {

        RouteMetric metric = routeMetricRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Route metric not found"));

        routeMetricRepository.delete(metric);
    }
}