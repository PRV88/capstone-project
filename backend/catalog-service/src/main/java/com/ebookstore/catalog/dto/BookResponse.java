package com.ebookstore.catalog.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class BookResponse {
    private Long id;
    private String title;
    private String author;
    private String isbn;
    private String description;
    private BigDecimal price;
    private Long categoryId;
    private String categoryName;
    private Long brandId;
    private String brandName;
    private String coverImageUrl;
    private String format;
    private Integer stockQty;
    private Double averageRating;
    private boolean featured;
    /** genres list — populated from categoryName for front-end compatibility */
    private List<String> genres;
    private LocalDateTime createdAt;
}
