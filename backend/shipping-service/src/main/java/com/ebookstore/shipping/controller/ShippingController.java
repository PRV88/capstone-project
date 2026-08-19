package com.ebookstore.shipping.controller;

import com.ebookstore.shipping.dto.*;
import com.ebookstore.shipping.entity.ShipmentStatus;
import com.ebookstore.shipping.service.ShippingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/shipments")
@RequiredArgsConstructor
public class ShippingController {

    private final ShippingService shippingService;

    @PostMapping
    public ResponseEntity<ShipmentResponse> create(@Valid @RequestBody CreateShipmentRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(shippingService.createShipment(req));
    }

    @GetMapping("/track/{trackingNumber}")
    public ResponseEntity<ShipmentResponse> track(@PathVariable String trackingNumber) {
        return ResponseEntity.ok(shippingService.getByTracking(trackingNumber));
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<List<ShipmentResponse>> byOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(shippingService.getByOrder(orderId));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ShipmentResponse> updateStatus(@PathVariable Long id,
                                                          @RequestParam ShipmentStatus status) {
        return ResponseEntity.ok(shippingService.updateStatus(id, status));
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<ShipmentResponse> returnShipment(@PathVariable Long id,
                                                            @RequestParam String reason) {
        return ResponseEntity.status(HttpStatus.CREATED).body(shippingService.createReturnShipment(id, reason));
    }

    @GetMapping("/rate")
    public ResponseEntity<Map<String, Object>> calculateRate(
            @RequestParam String carrier,
            @RequestParam String address) {
        BigDecimal rate = shippingService.calculateRate(carrier, address);
        return ResponseEntity.ok(Map.of(
                "carrier", carrier,
                "rate", rate,
                "estimatedDelivery", shippingService.estimateDelivery(carrier)
        ));
    }
}
