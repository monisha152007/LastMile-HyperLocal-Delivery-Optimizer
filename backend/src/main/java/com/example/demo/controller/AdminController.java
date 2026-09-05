package com.example.demo.controller;

import com.example.demo.entity.UserRole;
import com.example.demo.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('PLATFORM_ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PutMapping("/users/{id}/role")
    public ResponseEntity<?> updateRole(
            @PathVariable Long id,
            @RequestParam UserRole role) {

        return ResponseEntity.ok(
                adminService.updateUserRole(id, role)
        );
    }

    /*
     * Supports both endpoint names.
     *
     * Frontend uses:
     * PUT /api/admin/users/{id}/toggle-status
     *
     * Existing backend endpoint:
     * PUT /api/admin/users/{id}/toggle
     */
    @PutMapping({
            "/users/{id}/toggle",
            "/users/{id}/toggle-status"
    })
    public ResponseEntity<?> toggleUserStatus(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                adminService.toggleUserStatus(id)
        );
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(
            @PathVariable Long id) {

        adminService.deleteUser(id);

        return ResponseEntity.ok(
                "User deleted successfully"
        );
    }

    @GetMapping("/tasks")
    public ResponseEntity<?> getAllTasks() {
        return ResponseEntity.ok(
                adminService.getAllTasks()
        );
    }
}