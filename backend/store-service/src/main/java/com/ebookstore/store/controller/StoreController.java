package com.ebookstore.store.controller;

import com.ebookstore.store.dto.*;
import com.ebookstore.store.entity.*;
import com.ebookstore.store.service.StoreService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stores")
@RequiredArgsConstructor
public class StoreController {

    private final StoreService storeService;

    @PostMapping
    public ResponseEntity<StoreResponse> createStore(@Valid @RequestBody StoreRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(storeService.createStore(req));
    }

    @GetMapping
    public ResponseEntity<List<StoreResponse>> getAllStores() {
        return ResponseEntity.ok(storeService.getAllStores());
    }

    @GetMapping("/{id}")
    public ResponseEntity<StoreResponse> getStore(@PathVariable Long id) {
        return ResponseEntity.ok(storeService.getStoreById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<StoreResponse> updateStore(@PathVariable Long id,
                                                     @Valid @RequestBody StoreRequest req) {
        return ResponseEntity.ok(storeService.updateStore(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStore(@PathVariable Long id) {
        storeService.deleteStore(id);
        return ResponseEntity.noContent().build();
    }

    // ── Catalogs ───────────────────────────────────
    @PostMapping("/{storeId}/catalogs")
    public ResponseEntity<StoreCatalog> createCatalog(@PathVariable Long storeId,
                                                      @RequestParam String name,
                                                      @RequestParam(required = false) String description) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(storeService.createCatalog(storeId, name, description));
    }

    @GetMapping("/{storeId}/catalogs")
    public ResponseEntity<List<StoreCatalog>> getCatalogs(@PathVariable Long storeId) {
        return ResponseEntity.ok(storeService.getCatalogsByStore(storeId));
    }

    // ── Policies ───────────────────────────────────
    @PostMapping("/policies")
    public ResponseEntity<StorePolicy> createPolicy(@Valid @RequestBody StorePolicyRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(storeService.createPolicy(req));
    }

    @GetMapping("/{storeId}/policies")
    public ResponseEntity<List<StorePolicy>> getPolicies(@PathVariable Long storeId) {
        return ResponseEntity.ok(storeService.getPoliciesByStore(storeId));
    }
}
