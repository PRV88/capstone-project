package com.ebookstore.shipping.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "shipments")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Shipment {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String trackingNumber;

    @Column(nullable = false)
    private Long orderId;

    @Column(nullable = false)
    private Long userId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ShipmentStatus status;

    @Column(nullable = false)
    private String shippingAddress;

    private String carrier;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal shippingRate;

    private LocalDate estimatedDeliveryDate;
    private LocalDate actualDeliveryDate;

    private boolean returnShipment;
    private String returnReason;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist  void prePersist()  { createdAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate   void preUpdate()   { updatedAt = LocalDateTime.now(); }
}
