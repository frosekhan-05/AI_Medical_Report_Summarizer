package com.aimedical.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EditProfileRequest {
    private String name;
    private String gender;
    private String dateOfBirth;
    private String phoneNumber;
}
