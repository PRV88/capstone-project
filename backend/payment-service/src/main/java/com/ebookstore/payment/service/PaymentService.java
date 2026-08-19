package com.ebookstore.payment.service;

import com.ebookstore.payment.dto.*;
import com.ebookstore.payment.entity.*;
import com.ebookstore.payment.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final WalletRepository walletRepository;

    // ── Payment processing ─────────────────────────
    @Transactional
    public PaymentResponse processPayment(PaymentRequest req) {
        // Simulate gateway call — replace with real gateway client
        String gatewayRef = "GW-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Payment payment = Payment.builder()
                .transactionId(UUID.randomUUID().toString())
                .orderId(req.getOrderId())
                .userId(req.getUserId())
                .method(req.getMethod())
                .status(PaymentStatus.COMPLETED)   // assume success for demo
                .amount(req.getAmount())
                .refundedAmount(BigDecimal.ZERO)
                .gatewayRef(gatewayRef)
                .build();

        // Deduct from wallet if WALLET method
        if (req.getMethod() == PaymentMethod.WALLET) {
            Wallet wallet = walletRepository.findByUserId(req.getUserId())
                    .orElseThrow(() -> new RuntimeException("Wallet not found for user: " + req.getUserId()));
            if (wallet.getBalance().compareTo(req.getAmount()) < 0) {
                payment.setStatus(PaymentStatus.FAILED);
                payment.setFailureReason("Insufficient wallet balance");
            } else {
                wallet.setBalance(wallet.getBalance().subtract(req.getAmount()));
                walletRepository.save(wallet);
            }
        }

        return toResponse(paymentRepository.save(payment));
    }

    @Transactional(readOnly = true)
    public PaymentResponse getPaymentById(Long id) {
        return paymentRepository.findById(id).map(this::toResponse)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentsByOrder(Long orderId) {
        return paymentRepository.findByOrderId(orderId).stream().map(this::toResponse).toList();
    }

    // ── Refund ─────────────────────────────────────
    @Transactional
    public PaymentResponse refund(Long paymentId, BigDecimal amount) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        if (payment.getStatus() != PaymentStatus.COMPLETED) {
            throw new IllegalStateException("Only COMPLETED payments can be refunded");
        }
        BigDecimal newRefunded = payment.getRefundedAmount().add(amount);
        if (newRefunded.compareTo(payment.getAmount()) > 0) {
            throw new IllegalArgumentException("Refund exceeds payment amount");
        }
        payment.setRefundedAmount(newRefunded);
        payment.setStatus(newRefunded.compareTo(payment.getAmount()) == 0
                ? PaymentStatus.REFUNDED : PaymentStatus.PARTIALLY_REFUNDED);
        return toResponse(paymentRepository.save(payment));
    }

    // ── Wallet ─────────────────────────────────────
    @Transactional
    public Wallet getOrCreateWallet(Long userId) {
        return walletRepository.findByUserId(userId)
                .orElseGet(() -> walletRepository.save(Wallet.builder().userId(userId).build()));
    }

    @Transactional
    public Wallet topUpWallet(Long userId, BigDecimal amount) {
        Wallet w = getOrCreateWallet(userId);
        w.setBalance(w.getBalance().add(amount));
        return walletRepository.save(w);
    }

    @Transactional
    public Wallet addGiftPoints(Long userId, Integer points) {
        Wallet w = getOrCreateWallet(userId);
        w.setGiftPoints(w.getGiftPoints() + points);
        return walletRepository.save(w);
    }

    // ── Mapper ─────────────────────────────────────
    private PaymentResponse toResponse(Payment p) {
        PaymentResponse r = new PaymentResponse();
        r.setId(p.getId()); r.setTransactionId(p.getTransactionId());
        r.setOrderId(p.getOrderId()); r.setUserId(p.getUserId());
        r.setMethod(p.getMethod()); r.setStatus(p.getStatus());
        r.setAmount(p.getAmount()); r.setRefundedAmount(p.getRefundedAmount());
        r.setGatewayRef(p.getGatewayRef()); r.setCreatedAt(p.getCreatedAt());
        return r;
    }
}
