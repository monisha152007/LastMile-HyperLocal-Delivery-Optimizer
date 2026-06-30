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

    @ManyToOne
    @JoinColumn(name="task")
    private SystemUser owner;  

    @Column(nullable=false)
    private Double distanceKm;

    @Column(nullable=false)
    private Integer timeTakenMinutes;

    @
}