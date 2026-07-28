package com.example.demo.controller;
import com.example.demo.dto.DeliveryRequestDto;
import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.TaskStatus;
import com.example.demo.service.MerchantStoreService;
import com.example.demo.service.TaskDispatchService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import java.util.List;
import java.util.Map;
@RestController
@RequestMapping("/api/tasks")
@SecurityRequirement(name = "bearerAuth")
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {
    private final MerchantStoreService merchantStoreService;
    private final TaskDispatchService dispatchService;
    public TaskController(MerchantStoreService merchantStoreService,
                          TaskDispatchService dispatchService) {
        this.merchantStoreService = merchantStoreService;
        this.dispatchService = dispatchService;
    }
    @PostMapping("/create")
    @PreAuthorize("hasRole('MERCHANT_PARTNER')")
    public String create(@RequestBody DeliveryRequestDto dto) {
        merchantStoreService.createDeliveryRequest(dto);
        return "Task created successfully";
    }
    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('DISPATCH_MANAGER')")
    public DeliveryTask assignTask(
            @PathVariable Long id,
            @RequestBody Map<String, Long> payload) {

        return dispatchService.assignTaskToCourier(id, payload.get("courierId"));
    }
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('FIELD_COURIER') or hasRole('DISPATCH_MANAGER')")
    public DeliveryTask updateStatus(
            @PathVariable Long id,
            @RequestParam TaskStatus status) {

        return dispatchService.updateTaskStatus(id, status);
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('DISPATCH_MANAGER')")
    public List<?> pendingTasks() {
        return dispatchService.getPendingTasks();
    }

    @GetMapping("/available-couriers")
    @PreAuthorize("hasRole('DISPATCH_MANAGER')")
    public List<?> availableCouriers() {
        return dispatchService.getAvailableCouriers();
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('DISPATCH_MANAGER')")
    public List<?> allTasks() {
        return dispatchService.getAllTasks();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('DISPATCH_MANAGER') or hasRole('MERCHANT_PARTNER')")
    public DeliveryTask getTask(@PathVariable Long id) {

        return dispatchService.getAllTasks()
                .stream()
                .filter(task -> ((DeliveryTask) task).getId().equals(id))
                .map(task -> (DeliveryTask) task)
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Task not found"));
    }
}