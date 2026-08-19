package com.ebookstore.order.service;

import com.ebookstore.order.dto.*;
import com.ebookstore.order.entity.*;
import com.ebookstore.order.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;

    // ── Cart ──────────────────────────────────────
    @Transactional
    public CartItem addToCart(Long userId, Long bookId, String bookTitle, Integer qty, BigDecimal unitPrice) {
        return cartRepository.save(CartItem.builder()
                .userId(userId).bookId(bookId).bookTitle(bookTitle)
                .quantity(qty).unitPrice(unitPrice).build());
    }

    @Transactional(readOnly = true)
    public List<CartItem> getCart(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    @Transactional
    public void removeFromCart(Long userId, Long bookId) {
        cartRepository.deleteByUserIdAndBookId(userId, bookId);
    }

    @Transactional
    public void clearCart(Long userId) {
        cartRepository.deleteByUserId(userId);
    }

    // ── Orders ─────────────────────────────────────
    @Transactional
    public OrderResponse createOrder(CreateOrderRequest req) {
        Order order = Order.builder()
                .userId(req.getUserId())
                .status(OrderStatus.PENDING)
                .couponCode(req.getCouponCode())
                .giftPointsRedeemed(req.getGiftPointsRedeemed())
                .shippingAddress(req.getShippingAddress())
                .notes(req.getNotes())
                .build();

        List<OrderItem> items = req.getItems().stream().map(i -> {
            BigDecimal lineTotal = i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity()));
            return OrderItem.builder()
                    .order(order)
                    .bookId(i.getBookId()).bookTitle(i.getBookTitle())
                    .quantity(i.getQuantity()).unitPrice(i.getUnitPrice()).lineTotal(lineTotal)
                    .build();
        }).toList();

        order.setItems(items);
        BigDecimal subtotal = items.stream().map(OrderItem::getLineTotal).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal discount = BigDecimal.ZERO;
        if (req.getGiftPointsRedeemed() != null && req.getGiftPointsRedeemed() > 0) {
            discount = BigDecimal.valueOf(req.getGiftPointsRedeemed()).multiply(new BigDecimal("0.01"));
        }
        order.setSubtotal(subtotal);
        order.setDiscountAmount(discount);
        order.setTotal(subtotal.subtract(discount).max(BigDecimal.ZERO));

        Order saved = orderRepository.save(order);
        cartRepository.deleteByUserId(req.getUserId());
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id) {
        return orderRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public OrderResponse updateStatus(Long id, OrderStatus status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
        order.setStatus(status);
        return toResponse(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse cancelOrder(Long id) {
        return updateStatus(id, OrderStatus.CANCELLED);
    }

    @Transactional
    public OrderResponse requestReturn(Long id) {
        return updateStatus(id, OrderStatus.RETURN_REQUESTED);
    }

    // ── Mapper ─────────────────────────────────────
    private OrderResponse toResponse(Order o) {
        OrderResponse r = new OrderResponse();
        r.setId(o.getId()); r.setUserId(o.getUserId()); r.setStatus(o.getStatus());
        r.setSubtotal(o.getSubtotal()); r.setDiscountAmount(o.getDiscountAmount()); r.setTotal(o.getTotal());
        r.setCouponCode(o.getCouponCode()); r.setGiftPointsRedeemed(o.getGiftPointsRedeemed());
        r.setShippingAddress(o.getShippingAddress()); r.setCreatedAt(o.getCreatedAt()); r.setUpdatedAt(o.getUpdatedAt());
        r.setItems(o.getItems().stream().map(i -> {
            OrderResponse.OrderItemDto d = new OrderResponse.OrderItemDto();
            d.setBookId(i.getBookId()); d.setBookTitle(i.getBookTitle());
            d.setQuantity(i.getQuantity()); d.setUnitPrice(i.getUnitPrice()); d.setLineTotal(i.getLineTotal());
            return d;
        }).toList());
        return r;
    }
}
