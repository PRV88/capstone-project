package com.ebookstore.payment.dto;

import com.ebookstore.payment.entity.PaymentMethod;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class PaymentRequest {
    @NotNull private Long orderId;
    @NotNull private Long userId;
    @NotNull private PaymentMethod method;
    @NotNull @DecimalMin("0.01") private BigDecimal amount;
    private String cardToken;   // opaque token from front-end (no raw PAN)
}
