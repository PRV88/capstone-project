package com.ebookstore.catalog.controller;

import com.ebookstore.catalog.dto.*;
import com.ebookstore.catalog.entity.*;
import com.ebookstore.catalog.service.CatalogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * CatalogController
 *
 * Endpoints consumed by the React catalogue page:
 *
 *   GET /api/books                              → all books
 *   GET /api/books?search=<q>                   → title / author search
 *   GET /api/books?category=<name>              → books by category name
 *   GET /api/books?brandId=<id>                 → books by brand
 *   GET /api/books/featured                     → featured books
 *   GET /api/books/recommendations              → top-rated (≤10)
 *   GET /api/books/bestsellers                  → top-rated (≤10, alias)
 *   GET /api/books/new-launches                 → newest 6 books
 *   GET /api/books/{id}                         → book detail
 *   POST /api/books                             → create book
 *   PUT  /api/books/{id}                        → update book
 *   DELETE /api/books/{id}                      → delete book
 *
 *   GET /api/categories                         → all categories
 *   POST /api/categories                        → create category
 *   GET /api/brands                             → all brands
 *   POST /api/brands                            → create brand
 */
@RestController
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CatalogController {

    private final CatalogService catalogService;

    // ── Books ──────────────────────────────────────────────────────
    @GetMapping("/api/books")
    public ResponseEntity<List<BookResponse>> getAllBooks(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Long brandId) {

        if (search != null && !search.isBlank())
            return ResponseEntity.ok(catalogService.searchBooks(search));
        if (category != null && !category.isBlank())
            return ResponseEntity.ok(catalogService.getBooksByCategoryName(category));
        if (categoryId != null)
            return ResponseEntity.ok(catalogService.getBooksByCategory(categoryId));
        if (brandId != null)
            return ResponseEntity.ok(catalogService.getBooksByBrand(brandId));
        return ResponseEntity.ok(catalogService.getAllBooks());
    }

    @GetMapping("/api/books/featured")
    public ResponseEntity<List<BookResponse>> getFeatured() {
        return ResponseEntity.ok(catalogService.getFeaturedBooks());
    }

    /** Top-rated books — used as "Recommended for You" */
    @GetMapping("/api/books/recommendations")
    public ResponseEntity<List<BookResponse>> getRecommendations() {
        return ResponseEntity.ok(catalogService.getRecommendations());
    }

    /** Alias for recommendations — used as "Bestsellers this Month" */
    @GetMapping("/api/books/bestsellers")
    public ResponseEntity<List<BookResponse>> getBestsellers() {
        return ResponseEntity.ok(catalogService.getBestsellers());
    }

    /** Newest 6 books by createdAt */
    @GetMapping("/api/books/new-launches")
    public ResponseEntity<List<BookResponse>> getNewLaunches() {
        return ResponseEntity.ok(catalogService.getNewLaunches());
    }

    @GetMapping("/api/books/{id}")
    public ResponseEntity<BookResponse> getBook(@PathVariable Long id) {
        return ResponseEntity.ok(catalogService.getBookById(id));
    }

    @PostMapping("/api/books")
    public ResponseEntity<BookResponse> createBook(@Valid @RequestBody BookRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(catalogService.createBook(req));
    }

    @PutMapping("/api/books/{id}")
    public ResponseEntity<BookResponse> updateBook(@PathVariable Long id,
                                                   @Valid @RequestBody BookRequest req) {
        return ResponseEntity.ok(catalogService.updateBook(id, req));
    }

    @DeleteMapping("/api/books/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        catalogService.deleteBook(id);
        return ResponseEntity.noContent().build();
    }

    // ── Categories ─────────────────────────────────────────────────
    @GetMapping("/api/categories")
    public ResponseEntity<List<Category>> getCategories() {
        return ResponseEntity.ok(catalogService.getAllCategories());
    }

    @PostMapping("/api/categories")
    public ResponseEntity<Category> createCategory(@RequestParam String name,
                                                   @RequestParam(required = false) String description) {
        return ResponseEntity.status(HttpStatus.CREATED).body(catalogService.createCategory(name, description));
    }

    // ── Brands ─────────────────────────────────────────────────────
    @GetMapping("/api/brands")
    public ResponseEntity<List<Brand>> getBrands() {
        return ResponseEntity.ok(catalogService.getAllBrands());
    }

    @PostMapping("/api/brands")
    public ResponseEntity<Brand> createBrand(@RequestParam String name,
                                             @RequestParam(required = false) String logoUrl) {
        return ResponseEntity.status(HttpStatus.CREATED).body(catalogService.createBrand(name, logoUrl));
    }
}
