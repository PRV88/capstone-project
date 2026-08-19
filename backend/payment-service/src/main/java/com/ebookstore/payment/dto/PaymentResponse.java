package com.ebookstore.payment.dto;

import com.ebookstore.payment.entity.PaymentMethod;
import com.ebookstore.payment.entity.PaymentStatus;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class PaymentResponse {
    private Long id;
    private String transactionId;
    private Long orderId;
    private Long userId;
    private PaymentMethod method;
    private PaymentStatus status;
    private BigDecimal amount;
    private BigDecimal refundedAmount;
    private String gatewayRef;
    private LocalDateTime createdAt;
}
