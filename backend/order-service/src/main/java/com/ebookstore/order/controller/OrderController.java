package com.ebookstore.order.controller;

import com.ebookstore.order.dto.*;
import com.ebookstore.order.entity.*;
import com.ebookstore.order.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    // ── Cart ──────────────────────────────────────────────────────
    @GetMapping("/api/cart/{userId}")
    public ResponseEntity<List<?>> getCart(@PathVariable Long userId) {
        return ResponseEntity.ok(orderService.getCart(userId));
    }

    @PostMapping("/api/cart/{userId}/items")
    public ResponseEntity<?> addToCart(@PathVariable Long userId,
                                       @RequestParam Long bookId,
                                       @RequestParam String bookTitle,
                                       @RequestParam Integer quantity,
                                       @RequestParam BigDecimal unitPrice) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orderService.addToCart(userId, bookId, bookTitle, quantity, unitPrice));
    }

    @DeleteMapping("/api/cart/{userId}/items/{bookId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long userId,
                                               @PathVariable Long bookId) {
        orderService.removeFromCart(userId, bookId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/api/cart/{userId}")
    public ResponseEntity<Void> clearCart(@PathVariable Long userId) {
        orderService.clearCart(userId);
        return ResponseEntity.noContent().build();
    }

    // ── Orders ────────────────────────────────────────────────────
    @PostMapping("/api/orders")
    public ResponseEntity<OrderResponse> createOrder(@Valid @RequestBody CreateOrderRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.createOrder(req));
    }

    @GetMapping("/api/orders/{id}")
    public ResponseEntity<OrderResponse> getOrder(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    @GetMapping("/api/orders/user/{userId}")
    public ResponseEntity<List<OrderResponse>> getUserOrders(@PathVariable Long userId) {
        return ResponseEntity.ok(orderService.getOrdersByUser(userId));
    }

    @PatchMapping("/api/orders/{id}/status")
    public ResponseEntity<OrderResponse> updateStatus(@PathVariable Long id,
                                                      @RequestParam OrderStatus status) {
        return ResponseEntity.ok(orderService.updateStatus(id, status));
    }

    @PostMapping("/api/orders/{id}/cancel")
    public ResponseEntity<OrderResponse> cancelOrder(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.cancelOrder(id));
    }

    @PostMapping("/api/orders/{id}/return")
    public ResponseEntity<OrderResponse> returnOrder(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.requestReturn(id));
    }
}
