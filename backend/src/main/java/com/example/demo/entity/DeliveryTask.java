package com.example.demo.entity;

import jakarta.persistence.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.*;
@Setter
@Getter
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "delivery_tasks")
public class DeliveryTask{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String parcelName;

    @Column(columnDefinition="TEXT",nullable=false)
    private String pickupLocation;

    @Column(columnDefinition="TEXT",nullable=false)
    private String deliveryLocation;

    @Column(nullable=false)
    private Double packageWeightKg;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskStatus status;

    @Builder.Default
    private Integer priority=1;

    @ManyToOne 
    @JoinColumn(name="merchant_id")
    private MerchantStore merchant;

    @ManyToOne
    @JoinColumn(name="courier_id",nullable=true)
    private SystemUser courier;  


}