package com.ebookstore.store.dto;

import com.ebookstore.store.entity.PolicyType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StorePolicyRequest {
    @NotNull  private Long storeId;
    @NotNull  private PolicyType policyType;
    @NotBlank private String content;
}
