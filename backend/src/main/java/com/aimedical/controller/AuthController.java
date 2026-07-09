package com.aimedical.controller;

import com.aimedical.dto.AuthRequest;
import com.aimedical.dto.AuthResponse;
import com.aimedical.dto.RegisterRequest;
import com.aimedical.dto.ProfileResponse;
import com.aimedical.dto.EditProfileRequest;
import com.aimedical.entity.User;
import com.aimedical.service.AuthenticationService;
import java.security.Principal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationService authenticationService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            authenticationService.register(request);
            return ResponseEntity.ok("User registered successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        try {
            AuthResponse response = authenticationService.login(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid Email or Password.");
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Principal principal) {
        System.out.println("Received request for /api/auth/profile");
        try {
            if (principal == null) {
                System.out.println("Error: Principal is null. User is not authenticated.");
                return ResponseEntity.status(401).body(Map.of("error", "Unauthorized. Invalid or missing JWT."));
            }
            String email = principal.getName();
            System.out.println("Fetching profile for user: " + email);
            
            try {
                User user = authenticationService.getUserByEmail(email);
                System.out.println("Repository result: Found user with ID: " + user.getId());
                
                String createdAtStr = user.getCreatedAt() != null ? user.getCreatedAt().toString() : null;
                
                ProfileResponse response = new ProfileResponse(
                        user.getName() != null ? user.getName() : "Unknown",
                        user.getEmail(),
                        user.getRole() != null ? user.getRole() : "ROLE_USER",
                        user.getGender(),
                        user.getDateOfBirth(),
                        user.getAge(),
                        user.getPhoneNumber(),
                        createdAtStr
                );
                System.out.println("Successfully retrieved profile for: " + email);
                return ResponseEntity.ok(response);
                
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
            } catch (RuntimeException e) {
                // If user is not found, correctly return HTTP 404 with JSON
                System.out.println("Error: User not found in database for email: " + email);
                return ResponseEntity.status(404).body(Map.of("error", "User not found"));
            }
        } catch (Exception e) {
            System.out.println("Unexpected error retrieving profile: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException(e);
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody EditProfileRequest request, Principal principal) {
        System.out.println("Received PUT request for /api/auth/profile");
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body(Map.of("error", "Unauthorized. Invalid or missing JWT."));
            }
            
            if (request.getName() == null || request.getName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Name is required"));
            }

            String email = principal.getName();
            User updatedUser = authenticationService.updateUserProfile(email, request);
            
            String createdAtStr = updatedUser.getCreatedAt() != null ? updatedUser.getCreatedAt().toString() : null;
            
            ProfileResponse response = new ProfileResponse(
                    updatedUser.getName() != null ? updatedUser.getName() : "Unknown",
                    updatedUser.getEmail(),
                    updatedUser.getRole() != null ? updatedUser.getRole() : "ROLE_USER",
                    updatedUser.getGender(),
                    updatedUser.getDateOfBirth(),
                    updatedUser.getAge(),
                    updatedUser.getPhoneNumber(),
                    createdAtStr
            );
            
            System.out.println("Successfully updated profile for: " + email);
            return ResponseEntity.ok(response);
            
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(Map.of("error", "User not found"));
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException(e);
        }
    }
}
