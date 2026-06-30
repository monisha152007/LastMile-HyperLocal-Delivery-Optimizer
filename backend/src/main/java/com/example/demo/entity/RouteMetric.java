package com.example.demo.entity;

import jakarta.persistence.*;
import java.util.List;
import lombok.*;
@Setter
@Getter
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "route_metrics")
public class RouteMetric{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name="task_id")
    private DeliveryTask task;  

    private Double distanceKm;

    private Integer timeTakenMinutes;

    private Double efficiencyScore;
}