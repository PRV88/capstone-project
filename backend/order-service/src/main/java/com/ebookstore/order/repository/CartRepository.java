package com.ebookstore.order.repository;

import com.ebookstore.order.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CartRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserId(Long userId);
    void deleteByUserIdAndBookId(Long userId, Long bookId);
    void deleteByUserId(Long userId);
}
