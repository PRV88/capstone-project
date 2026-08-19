package com.ebookstore.store.repository;

import com.ebookstore.store.entity.StorePolicy;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StorePolicyRepository extends JpaRepository<StorePolicy, Long> {
    List<StorePolicy> findByStoreId(Long storeId);
}
