package com.example.demo.service;

import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import com.example.demo.repository.DeliveryTaskRepository;
import com.example.demo.repository.SystemUserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.exception.ResourceNotFoundException;

import java.util.List;

@Service
@Transactional
public class AdminService {

    private final SystemUserRepository systemUserRepository;
    private final DeliveryTaskRepository deliveryTaskRepository;

    public AdminService(SystemUserRepository systemUserRepository,
                        DeliveryTaskRepository deliveryTaskRepository) {
        this.systemUserRepository = systemUserRepository;
        this.deliveryTaskRepository = deliveryTaskRepository;
    }

    // Return all users
    public List<SystemUser> getAllUsers() {
        return systemUserRepository.findAll();
    }

    // Update user role
    public SystemUser updateUserRole(Long id, UserRole role) {

        SystemUser user = systemUserRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole(role);

        return systemUserRepository.save(user);
    }

    // Enable / Disable user
    public SystemUser toggleUserStatus(Long id) {

        SystemUser user = systemUserRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(!user.isActive());

        return systemUserRepository.save(user);
    }

    // Delete user
    public void deleteUser(Long id) {

        if (!systemUserRepository.existsById(id)) {
            throw new ResourceNotFoundException("Task not found");
        }

        systemUserRepository.deleteById(id);
    }

    // Return all delivery tasks
    public List<DeliveryTask> getAllTasks() {
        return deliveryTaskRepository.findAll();
    }
}