package com.ebookstore.catalog.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class BookRequest {
    @NotBlank private String title;
    @NotBlank private String author;
    private String isbn;
    private String description;
    @NotNull @DecimalMin("0.01") private BigDecimal price;
    private Long categoryId;
    private Long brandId;
    private String coverImageUrl;
    @Min(0) private Integer stockQty;
    private boolean featured;
}
