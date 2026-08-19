package com.ebookstore.store.repository;

import com.ebookstore.store.entity.Store;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StoreRepository extends JpaRepository<Store, Long> {
    List<Store> findByOwnerId(String ownerId);
}
