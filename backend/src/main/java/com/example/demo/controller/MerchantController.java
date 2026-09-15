package com.example.demo.controller;

import com.example.demo.dto.DeliveryRequestDto;
import com.example.demo.service.MerchantStoreService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/merchants")
@CrossOrigin(origins = "http://localhost:3000")
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('MERCHANT_PARTNER')")
public class MerchantController {

    private final MerchantStoreService merchantStoreService;

    public MerchantController() {
        this.merchantStoreService = null;
    }

    @Autowired
    public MerchantController(
            MerchantStoreService merchantStoreService) {
        this.merchantStoreService = merchantStoreService;
    }

    @GetMapping("/my-stores")
    public Object myStores(
            Authentication authentication) {

        return merchantStoreService.getStoresByOwner(
                authentication.getName()
        );
    }

    @GetMapping("/stores/{storeId}/tasks")
    public Object storeTasks(
            @PathVariable Long storeId) {

        return merchantStoreService.getTasksByStore(storeId);
    }

    @GetMapping("/my-tasks")
    public Object myTasks(
            Authentication authentication) {

        return merchantStoreService.getTasksByOwner(
                authentication.getName()
        );
    }

    @PutMapping("/tasks/{id}")
    public Object updateTask(
            @PathVariable Long id,
            @RequestBody DeliveryRequestDto dto,
            Authentication authentication) {

        return merchantStoreService.updateTask(
                id,
                dto,
                authentication.getName()
        );
    }

    @DeleteMapping("/tasks/{id}")
    public String deleteTask(
            @PathVariable Long id,
            Authentication authentication) {

        merchantStoreService.deleteTask(
                id,
                authentication.getName()
        );

        return "Parcel deleted successfully";
    }
}