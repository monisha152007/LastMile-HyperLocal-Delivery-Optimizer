package com.example.demo.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.TaskStatus;
import com.example.demo.repository.DeliveryTaskRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class AdminService {

    @Autowired
    private SystemUserRepository systemUserRepository;

    @Autowired
    private DeliveryTaskRepository deliveryTaskRepository;

    public AdminService() {
    }

    public List<SystemUser> getAllUsers() {
        return systemUserRepository.findAll();
    }

    public SystemUser activateUser(Long userId) {

        SystemUser user = systemUserRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(true);

        return systemUserRepository.save(user);
    }

    public SystemUser deactivateUser(Long userId) {

        SystemUser user = systemUserRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(false);

        return systemUserRepository.save(user);
    }

    public Map<String, Object> getDashboardStats() {

        Map<String, Object> stats = new HashMap<>();

        List<SystemUser> users = systemUserRepository.findAll();
        List<DeliveryTask> tasks = deliveryTaskRepository.findAll();

        stats.put("totalUsers", users.size());
        stats.put("totalTasks", tasks.size());

        long completedTasks = tasks.stream()
                .filter(task -> task.getStatus() == TaskStatus.COMPLETED)
                .count();

        long pendingTasks = tasks.stream()
                .filter(task -> task.getStatus() == TaskStatus.PENDING)
                .count();

        stats.put("completedTasks", completedTasks);
        stats.put("pendingTasks", pendingTasks);

        return stats;
    }
}