package com.ebookstore.order.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class CreateOrderRequest {
    @NotNull private Long userId;
    @NotEmpty private List<OrderItemRequest> items;
    private String couponCode;
    private Integer giftPointsRedeemed;
    private String shippingAddress;
    private String notes;

    @Data
    public static class OrderItemRequest {
        @NotNull private Long bookId;
        @NotBlank private String bookTitle;
        @Min(1) private Integer quantity;
        @NotNull @DecimalMin("0.01") private BigDecimal unitPrice;
    }
}
