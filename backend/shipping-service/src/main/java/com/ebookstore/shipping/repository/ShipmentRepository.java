package com.ebookstore.shipping.repository;

import com.ebookstore.shipping.entity.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {
    Optional<Shipment> findByTrackingNumber(String trackingNumber);
    List<Shipment> findByOrderId(Long orderId);
    List<Shipment> findByUserId(Long userId);
    List<Shipment> findByReturnShipmentTrue();
}
