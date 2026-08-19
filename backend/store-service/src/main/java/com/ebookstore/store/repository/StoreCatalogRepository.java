package com.ebookstore.store.repository;

import com.ebookstore.store.entity.StoreCatalog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StoreCatalogRepository extends JpaRepository<StoreCatalog, Long> {
    List<StoreCatalog> findByStoreId(Long storeId);
}
