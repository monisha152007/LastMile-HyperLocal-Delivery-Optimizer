package com.example.demo.controller;

import com.example.demo.entity.DeliveryTask;
import com.example.demo.service.CourierService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courier")
@RequiredArgsConstructor
public class CourierController {

    private final CourierService courierService;

    // Get all tasks assigned to a courier
    @GetMapping("/{courierId}/tasks")
    public ResponseEntity<List<DeliveryTask>> getAssignedTasks(
            @PathVariable Long courierId) {

        return ResponseEntity.ok(
                courierService.getAssignedTasks(courierId)
        );
    }

    // Update the status of a delivery task
    @PutMapping("/tasks/{taskId}/status")
    public ResponseEntity<DeliveryTask> updateTaskStatus(
            @PathVariable Long taskId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                courierService.updateTaskStatus(taskId, status)
        );
    }

    // Get a specific delivery task
    @GetMapping("/tasks/{taskId}")
    public ResponseEntity<DeliveryTask> getTaskById(
            @PathVariable Long taskId) {

        return ResponseEntity.ok(
                courierService.getTaskById(taskId)
        );
    }

    // Mark a task as completed
    @PutMapping("/tasks/{taskId}/complete")
    public ResponseEntity<DeliveryTask> completeTask(
            @PathVariable Long taskId) {

        return ResponseEntity.ok(
                courierService.completeTask(taskId)
        );
    }
}