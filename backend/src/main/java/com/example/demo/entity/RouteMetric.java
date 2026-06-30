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

    @Column(nullable=false)
    private Double distanceKm;

    @Column(columnDefinition="TEXT",nullable=false)
    private String address;

    @ManyToOne
    @JoinColumn(name="owner_id")
    private SystemUser owner;  
}