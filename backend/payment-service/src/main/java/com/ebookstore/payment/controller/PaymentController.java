package com.ebookstore.payment.controller;

import com.ebookstore.payment.dto.*;
import com.ebookstore.payment.entity.Wallet;
import com.ebookstore.payment.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/process")
    public ResponseEntity<PaymentResponse> process(@Valid @RequestBody PaymentRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(paymentService.processPayment(req));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentResponse> getPayment(@PathVariable Long id) {
        return ResponseEntity.ok(paymentService.getPaymentById(id));
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<List<PaymentResponse>> getByOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(paymentService.getPaymentsByOrder(orderId));
    }

    @PostMapping("/{id}/refund")
    public ResponseEntity<PaymentResponse> refund(@PathVariable Long id,
                                                   @RequestParam BigDecimal amount) {
        return ResponseEntity.ok(paymentService.refund(id, amount));
    }

    // ── Wallet ─────────────────────────────────────────────────────
    @GetMapping("/wallet/{userId}")
    public ResponseEntity<Wallet> getWallet(@PathVariable Long userId) {
        return ResponseEntity.ok(paymentService.getOrCreateWallet(userId));
    }

    @PostMapping("/wallet/{userId}/topup")
    public ResponseEntity<Wallet> topUp(@PathVariable Long userId,
                                        @RequestParam BigDecimal amount) {
        return ResponseEntity.ok(paymentService.topUpWallet(userId, amount));
    }

    @PostMapping("/wallet/{userId}/gift-points")
    public ResponseEntity<Wallet> addGiftPoints(@PathVariable Long userId,
                                                 @RequestParam Integer points) {
        return ResponseEntity.ok(paymentService.addGiftPoints(userId, points));
    }
}
