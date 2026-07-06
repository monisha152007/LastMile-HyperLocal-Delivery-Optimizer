package com.example.demo.service;

import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.TaskStatus;
import com.example.demo.entity.UserRole;
import com.example.demo.repository.DeliveryTaskRepository;
import com.example.demo.repository.SystemUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TaskDispatchService {

    private final DeliveryTaskRepository deliveryTaskRepository;
    private final SystemUserRepository systemUserRepository;

    public TaskDispatchService() {
        this.deliveryTaskRepository = null;
        this.systemUserRepository = null;
    }

    @Autowired
    public TaskDispatchService(DeliveryTaskRepository deliveryTaskRepository,
                               SystemUserRepository systemUserRepository) {
        this.deliveryTaskRepository = deliveryTaskRepository;
        this.systemUserRepository = systemUserRepository;
    }

    @Transactional
    public DeliveryTask assignTaskToCourier(Long taskId, Long courierId) {

        DeliveryTask task = deliveryTaskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        SystemUser courier = systemUserRepository.findById(courierId)
                .orElseThrow(() -> new RuntimeException("Courier not found"));

        task.setCourier(courier);
        task.setStatus(TaskStatus.PENDING);

        return deliveryTaskRepository.save(task);
    }

    @Transactional
    public DeliveryTask updateTaskStatus(Long taskId, TaskStatus status) {

        DeliveryTask task = deliveryTaskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setStatus(status);

        return deliveryTaskRepository.save(task);
    }

    public List<DeliveryTask> getPendingTasks() {
        return deliveryTaskRepository.findByStatus(TaskStatus.PENDING);
    }

    public List<SystemUser> getAvailableCouriers() {
        return systemUserRepository.findByRoleAndIsActive(
                UserRole.FIELD_COURIER,
                true
        );
    }

    public List<DeliveryTask> getAllTasks() {
        return deliveryTaskRepository.findAll();
    }

    public List<DeliveryTask> getCourierTasks(String username) {

        SystemUser courier = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<TaskStatus> activeStatuses = List.of(
                TaskStatus.ASSIGNED,
                TaskStatus.PENDING,
                TaskStatus.PICKED_UP
        );

        return deliveryTaskRepository.findByCourierIdAndStatusIn(
                courier.getId(),
                activeStatuses
        );
    }
}