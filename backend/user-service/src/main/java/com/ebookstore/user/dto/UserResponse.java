package com.ebookstore.user.dto;

import com.ebookstore.user.entity.Role;
import com.ebookstore.user.entity.UserType;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Set;

@Data
public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private UserType userType;
    private Set<Role> roles;
    private boolean enabled;
    private LocalDateTime createdAt;
}
