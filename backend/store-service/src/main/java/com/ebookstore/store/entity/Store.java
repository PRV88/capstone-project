package com.ebookstore.store.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "stores")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Store {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;
    private String ownerId;   // reference to user-service userId

    @Enumerated(EnumType.STRING)
    private StoreStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist  void prePersist()  { createdAt = updatedAt = LocalDateTime.now(); status = StoreStatus.ACTIVE; }
    @PreUpdate   void preUpdate()   { updatedAt = LocalDateTime.now(); }
}
