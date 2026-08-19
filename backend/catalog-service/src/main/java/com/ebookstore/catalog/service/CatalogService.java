package com.ebookstore.catalog.service;

import com.ebookstore.catalog.dto.*;
import com.ebookstore.catalog.entity.*;
import com.ebookstore.catalog.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CatalogService {

    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;

    // ── Books ──────────────────────────────────────
    @Transactional(readOnly = true)
    public List<BookResponse> getAllBooks() {
        return bookRepository.findAll().stream().map(this::toBookResponse).toList();
    }

    @Transactional(readOnly = true)
    public BookResponse getBookById(Long id) {
        return bookRepository.findById(id)
                .map(this::toBookResponse)
                .orElseThrow(() -> new RuntimeException("Book not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<BookResponse> getBooksByCategory(Long categoryId) {
        return bookRepository.findByCategoryId(categoryId).stream().map(this::toBookResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<BookResponse> getBooksByCategoryName(String categoryName) {
        return bookRepository.findByCategoryNameIgnoreCase(categoryName)
                .stream().map(this::toBookResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<BookResponse> getBooksByBrand(Long brandId) {
        return bookRepository.findByBrandId(brandId).stream().map(this::toBookResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<BookResponse> searchBooks(String keyword) {
        return bookRepository
                .findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(keyword, keyword)
                .stream().map(this::toBookResponse).toList();
    }

    /** Top-rated — "Recommended for You" */
    @Transactional(readOnly = true)
    public List<BookResponse> getRecommendations() {
        return bookRepository.findTopRated(PageRequest.of(0, 10))
                .stream().map(this::toBookResponse).toList();
    }

    /** Bestsellers (top-rated alias) */
    @Transactional(readOnly = true)
    public List<BookResponse> getBestsellers() {
        return bookRepository.findTopRated(PageRequest.of(0, 6))
                .stream().map(this::toBookResponse).toList();
    }

    /** New Launches — 6 newest by createdAt */
    @Transactional(readOnly = true)
    public List<BookResponse> getNewLaunches() {
        return bookRepository.findNewest(PageRequest.of(0, 6))
                .stream().map(this::toBookResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<BookResponse> getFeaturedBooks() {
        return bookRepository.findByFeaturedTrue().stream().map(this::toBookResponse).toList();
    }

    @Transactional
    public BookResponse createBook(BookRequest req) {
        Book book = Book.builder()
                .title(req.getTitle())
                .author(req.getAuthor())
                .isbn(req.getIsbn())
                .description(req.getDescription())
                .price(req.getPrice())
                .coverImageUrl(req.getCoverImageUrl())
                .stockQty(req.getStockQty())
                .featured(req.isFeatured())
                .build();
        if (req.getCategoryId() != null) {
            book.setCategory(categoryRepository.findById(req.getCategoryId()).orElse(null));
        }
        if (req.getBrandId() != null) {
            book.setBrand(brandRepository.findById(req.getBrandId()).orElse(null));
        }
        return toBookResponse(bookRepository.save(book));
    }

    @Transactional
    public BookResponse updateBook(Long id, BookRequest req) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found: " + id));
        book.setTitle(req.getTitle()); book.setAuthor(req.getAuthor());
        book.setIsbn(req.getIsbn()); book.setDescription(req.getDescription());
        book.setPrice(req.getPrice()); book.setCoverImageUrl(req.getCoverImageUrl());
        book.setStockQty(req.getStockQty()); book.setFeatured(req.isFeatured());
        return toBookResponse(bookRepository.save(book));
    }

    @Transactional
    public void deleteBook(Long id) { bookRepository.deleteById(id); }

    // ── Categories ─────────────────────────────────
    @Transactional(readOnly = true)
    public List<Category> getAllCategories() { return categoryRepository.findAll(); }

    @Transactional
    public Category createCategory(String name, String description) {
        return categoryRepository.save(Category.builder().name(name).description(description).build());
    }

    // ── Brands ─────────────────────────────────────
    @Transactional(readOnly = true)
    public List<Brand> getAllBrands() { return brandRepository.findAll(); }

    @Transactional
    public Brand createBrand(String name, String logoUrl) {
        return brandRepository.save(Brand.builder().name(name).logoUrl(logoUrl).build());
    }

    // ── Mapper ─────────────────────────────────────
    private BookResponse toBookResponse(Book b) {
        BookResponse r = new BookResponse();
        r.setId(b.getId()); r.setTitle(b.getTitle()); r.setAuthor(b.getAuthor());
        r.setIsbn(b.getIsbn()); r.setDescription(b.getDescription()); r.setPrice(b.getPrice());
        r.setCoverImageUrl(b.getCoverImageUrl()); r.setFormat(b.getFormat());
        r.setStockQty(b.getStockQty());
        r.setAverageRating(b.getAverageRating()); r.setFeatured(b.isFeatured());
        r.setCreatedAt(b.getCreatedAt());
        if (b.getCategory() != null) {
            r.setCategoryId(b.getCategory().getId());
            r.setCategoryName(b.getCategory().getName());
            r.setGenres(java.util.List.of(b.getCategory().getName()));
        }
        if (b.getBrand() != null) { r.setBrandId(b.getBrand().getId()); r.setBrandName(b.getBrand().getName()); }
        return r;
    }
}
