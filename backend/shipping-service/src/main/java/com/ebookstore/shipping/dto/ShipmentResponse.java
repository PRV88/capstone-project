package com.ebookstore.shipping.dto;

import com.ebookstore.shipping.entity.ShipmentStatus;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class ShipmentResponse {
    private Long id;
    private String trackingNumber;
    private Long orderId;
    private Long userId;
    private ShipmentStatus status;
    private String shippingAddress;
    private String carrier;
    private BigDecimal shippingRate;
    private LocalDate estimatedDeliveryDate;
    private LocalDate actualDeliveryDate;
    private boolean returnShipment;
    private LocalDateTime createdAt;
}
