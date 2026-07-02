package com.example.demo.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.TaskStatus;
import com.example.demo.entity.UserRole;
import com.example.demo.repository.DeliveryTaskRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class TaskDispatchService {

    @Autowired
    private DeliveryTaskRepository deliveryTaskRepository;

    @Autowired
    private SystemUserRepository systemUserRepository;

    public TaskDispatchService() {
    }

    public DeliveryTask assignTaskToCourier(Long taskId, Long courierId) {

        DeliveryTask task = deliveryTaskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        SystemUser courier = systemUserRepository.findById(courierId)
                .orElseThrow(() -> new RuntimeException("Courier not found"));

        if (courier.getRole() != UserRole.FIELD_COURIER) {
            throw new RuntimeException("User is not a courier");
        }

        task.setCourier(courier);
        task.setStatus(TaskStatus.PENDING);

        return deliveryTaskRepository.save(task);
    }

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

        return systemUserRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == UserRole.FIELD_COURIER)
                .filter(SystemUser::isActive)
                .toList();
    }

    public List<DeliveryTask> getAllTasks() {
        return deliveryTaskRepository.findAll();
    }

    public List<DeliveryTask> getCourierTasks(String username) {

        SystemUser courier = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Courier not found"));

        return deliveryTaskRepository.findByCourierIdAndStatusIn(
                courier.getId(),
                Arrays.asList(
                        TaskStatus.PENDING,
                        TaskStatus.PICKED_UP,
                        TaskStatus.COMPLETED
                ));
    }
}
