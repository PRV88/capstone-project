package com.ebookstore.store.service;

import com.ebookstore.store.dto.*;
import com.ebookstore.store.entity.*;
import com.ebookstore.store.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StoreService {

    private final StoreRepository storeRepository;
    private final StoreCatalogRepository catalogRepository;
    private final StorePolicyRepository policyRepository;

    // ── Store ──────────────────────────────────────
    @Transactional
    public StoreResponse createStore(StoreRequest req) {
        Store store = Store.builder()
                .name(req.getName())
                .description(req.getDescription())
                .ownerId(req.getOwnerId())
                .build();
        return toStoreResponse(storeRepository.save(store));
    }

    @Transactional(readOnly = true)
    public List<StoreResponse> getAllStores() {
        return storeRepository.findAll().stream().map(this::toStoreResponse).toList();
    }

    @Transactional(readOnly = true)
    public StoreResponse getStoreById(Long id) {
        return storeRepository.findById(id)
                .map(this::toStoreResponse)
                .orElseThrow(() -> new RuntimeException("Store not found: " + id));
    }

    @Transactional
    public StoreResponse updateStore(Long id, StoreRequest req) {
        Store store = storeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Store not found: " + id));
        store.setName(req.getName());
        store.setDescription(req.getDescription());
        return toStoreResponse(storeRepository.save(store));
    }

    @Transactional
    public void deleteStore(Long id) {
        storeRepository.deleteById(id);
    }

    // ── Catalog ────────────────────────────────────
    @Transactional
    public StoreCatalog createCatalog(Long storeId, String name, String description) {
        Store store = storeRepository.findById(storeId)
                .orElseThrow(() -> new RuntimeException("Store not found: " + storeId));
        StoreCatalog catalog = StoreCatalog.builder()
                .name(name)
                .description(description)
                .store(store)
                .build();
        return catalogRepository.save(catalog);
    }

    @Transactional(readOnly = true)
    public List<StoreCatalog> getCatalogsByStore(Long storeId) {
        return catalogRepository.findByStoreId(storeId);
    }

    // ── Policy ─────────────────────────────────────
    @Transactional
    public StorePolicy createPolicy(StorePolicyRequest req) {
        Store store = storeRepository.findById(req.getStoreId())
                .orElseThrow(() -> new RuntimeException("Store not found: " + req.getStoreId()));
        StorePolicy policy = StorePolicy.builder()
                .store(store)
                .policyType(req.getPolicyType())
                .content(req.getContent())
                .build();
        return policyRepository.save(policy);
    }

    @Transactional(readOnly = true)
    public List<StorePolicy> getPoliciesByStore(Long storeId) {
        return policyRepository.findByStoreId(storeId);
    }

    // ── Mapper ─────────────────────────────────────
    private StoreResponse toStoreResponse(Store s) {
        StoreResponse r = new StoreResponse();
        r.setId(s.getId()); r.setName(s.getName());
        r.setDescription(s.getDescription()); r.setOwnerId(s.getOwnerId());
        r.setStatus(s.getStatus()); r.setCreatedAt(s.getCreatedAt());
        return r;
    }
}
