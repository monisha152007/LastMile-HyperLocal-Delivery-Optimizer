package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.example.demo.entity.RouteMetric;

@Repository
public interface RouteMetricRepository extends JpaRepository<RouteMetric, Long> {

    @Query("SELECT AVG(m.efficiencyScore) FROM RouteMetric m")
    Double getAverageEfficiencyScore();

}
