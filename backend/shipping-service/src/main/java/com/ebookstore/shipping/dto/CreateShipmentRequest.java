package com.ebookstore.shipping.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class CreateShipmentRequest {
    @NotNull  private Long orderId;
    @NotNull  private Long userId;
    @NotBlank private String shippingAddress;
    @NotBlank private String carrier;
}
