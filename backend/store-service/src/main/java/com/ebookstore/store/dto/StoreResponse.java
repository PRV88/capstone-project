package com.ebookstore.store.dto;

import com.ebookstore.store.entity.StoreStatus;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class StoreResponse {
    private Long id;
    private String name;
    private String description;
    private String ownerId;
    private StoreStatus status;
    private LocalDateTime createdAt;
}
