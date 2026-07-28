package com.example.demo.entity;

import jakarta.persistence.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.*;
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


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getParcelName() {
        return parcelName;
    }

    public void setParcelName(String parcelName) {
        this.parcelName = parcelName;
    }

    public String getPickupLocation() {
        return pickupLocation;
    }

    public void setPickupLocation(String pickupLocation) {
        this.pickupLocation = pickupLocation;
    }

    public String getDeliveryLocation() {
        return deliveryLocation;
    }

    public void setDeliveryLocation(String deliveryLocation) {
        this.deliveryLocation = deliveryLocation;
    }

    public Double getPackageWeightKg() {
        return packageWeightKg;
    }

    public void setPackageWeightKg(Double packageWeightKg) {
        this.packageWeightKg = packageWeightKg;
    }

    public TaskStatus getStatus() {
        return status;
    }

    public void setStatus(TaskStatus status) {
        this.status = status;
    }

    public Integer getPriority() {
        return priority;
    }

    public void setPriority(Integer priority) {
        this.priority = priority;
    }

    public MerchantStore getMerchant() {
        return merchant;
    }

    public void setMerchant(MerchantStore merchant) {
        this.merchant = merchant;
    }

    public SystemUser getCourier() {
        return courier;
    }

    public void setCourier(SystemUser courier) {
        this.courier = courier;
    }
}