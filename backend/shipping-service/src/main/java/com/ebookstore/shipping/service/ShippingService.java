package com.ebookstore.shipping.service;

import com.ebookstore.shipping.dto.*;
import com.ebookstore.shipping.entity.*;
import com.ebookstore.shipping.repository.ShipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ShippingService {

    private final ShipmentRepository shipmentRepository;

    // ── Rate calculation (simplified) ──────────────
    public BigDecimal calculateRate(String carrier, String address) {
        // Real implementation would call a carrier API
        return switch (carrier.toUpperCase()) {
            case "FEDEX"  -> new BigDecimal("5.99");
            case "UPS"    -> new BigDecimal("6.49");
            case "USPS"   -> new BigDecimal("3.99");
            default       -> new BigDecimal("4.99");
        };
    }

    public LocalDate estimateDelivery(String carrier) {
        int days = switch (carrier.toUpperCase()) {
            case "FEDEX" -> 2;
            case "UPS"   -> 3;
            case "USPS"  -> 5;
            default      -> 4;
        };
        return LocalDate.now().plusDays(days);
    }

    // ── Shipments ─────────────────────────────────
    @Transactional
    public ShipmentResponse createShipment(CreateShipmentRequest req) {
        BigDecimal rate = calculateRate(req.getCarrier(), req.getShippingAddress());
        Shipment shipment = Shipment.builder()
                .trackingNumber("TRK-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase())
                .orderId(req.getOrderId())
                .userId(req.getUserId())
                .status(ShipmentStatus.CREATED)
                .shippingAddress(req.getShippingAddress())
                .carrier(req.getCarrier())
                .shippingRate(rate)
                .estimatedDeliveryDate(estimateDelivery(req.getCarrier()))
                .returnShipment(false)
                .build();
        return toResponse(shipmentRepository.save(shipment));
    }

    @Transactional(readOnly = true)
    public ShipmentResponse getByTracking(String trackingNumber) {
        return shipmentRepository.findByTrackingNumber(trackingNumber)
                .map(this::toResponse)
                .orElseThrow(() -> new RuntimeException("Shipment not found: " + trackingNumber));
    }

    @Transactional(readOnly = true)
    public List<ShipmentResponse> getByOrder(Long orderId) {
        return shipmentRepository.findByOrderId(orderId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public ShipmentResponse updateStatus(Long id, ShipmentStatus status) {
        Shipment s = shipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Shipment not found: " + id));
        s.setStatus(status);
        if (status == ShipmentStatus.DELIVERED) {
            s.setActualDeliveryDate(LocalDate.now());
        }
        return toResponse(shipmentRepository.save(s));
    }

    @Transactional
    public ShipmentResponse createReturnShipment(Long originalShipmentId, String reason) {
        Shipment original = shipmentRepository.findById(originalShipmentId)
                .orElseThrow(() -> new RuntimeException("Shipment not found: " + originalShipmentId));
        Shipment ret = Shipment.builder()
                .trackingNumber("RTN-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase())
                .orderId(original.getOrderId())
                .userId(original.getUserId())
                .status(ShipmentStatus.RETURN_INITIATED)
                .shippingAddress(original.getShippingAddress())
                .carrier(original.getCarrier())
                .shippingRate(BigDecimal.ZERO)
                .returnShipment(true)
                .returnReason(reason)
                .estimatedDeliveryDate(LocalDate.now().plusDays(7))
                .build();
        return toResponse(shipmentRepository.save(ret));
    }

    // ── Mapper ─────────────────────────────────────
    private ShipmentResponse toResponse(Shipment s) {
        ShipmentResponse r = new ShipmentResponse();
        r.setId(s.getId()); r.setTrackingNumber(s.getTrackingNumber());
        r.setOrderId(s.getOrderId()); r.setUserId(s.getUserId());
        r.setStatus(s.getStatus()); r.setShippingAddress(s.getShippingAddress());
        r.setCarrier(s.getCarrier()); r.setShippingRate(s.getShippingRate());
        r.setEstimatedDeliveryDate(s.getEstimatedDeliveryDate());
        r.setActualDeliveryDate(s.getActualDeliveryDate());
        r.setReturnShipment(s.isReturnShipment()); r.setCreatedAt(s.getCreatedAt());
        return r;
    }
}
