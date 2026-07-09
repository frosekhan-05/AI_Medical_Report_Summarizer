package com.aimedical.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String gender;
    private String dateOfBirth;
    private Integer age;
    private String phoneNumber;
}
