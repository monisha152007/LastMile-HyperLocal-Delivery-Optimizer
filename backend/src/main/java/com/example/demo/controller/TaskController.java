package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.TaskStatus;
import com.example.demo.service.TaskDispatchService;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskDispatchService taskDispatchService;

    public TaskController() {
    }

    // Assign task to courier
    @PutMapping("/{taskId}/assign/{courierId}")
    public DeliveryTask assignTaskToCourier(@PathVariable Long taskId,
                                            @PathVariable Long courierId) {
        return taskDispatchService.assignTaskToCourier(taskId, courierId);
    }

    // Update task status
    @PutMapping("/{taskId}/status")
    public DeliveryTask updateTaskStatus(@PathVariable Long taskId,
                                         @RequestParam TaskStatus status) {
        return taskDispatchService.updateTaskStatus(taskId, status);
    }

    // Get all pending tasks
    @GetMapping("/pending")
    public List<DeliveryTask> getPendingTasks() {
        return taskDispatchService.getPendingTasks();
    }

    // Get all tasks
    @GetMapping
    public List<DeliveryTask> getAllTasks() {
        return taskDispatchService.getAllTasks();
    }

    // Get tasks assigned to a courier
    @GetMapping("/courier/{username}")
    public List<DeliveryTask> getCourierTasks(@PathVariable String username) {
        return taskDispatchService.getCourierTasks(username);
    }
}