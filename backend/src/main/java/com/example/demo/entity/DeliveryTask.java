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
@Table(name = "delivery_tasks")
public class DeliveryTask{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique=True,nullable=false)
    private String parcelName;

    @Column(,nullable=false)
    private String pickupLocation;

    @Column(,nullable=false)
    private String packageWeightKg;

    @Column(,nullable=false)
    private String deliveryLocation;

    @Column(,nullable=false)
    private String pickupLocation;

    


}