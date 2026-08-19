package com.ebookstore.catalog.repository;

import com.ebookstore.catalog.entity.Book;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {
    List<Book> findByCategoryId(Long categoryId);
    List<Book> findByBrandId(Long brandId);
    List<Book> findByFeaturedTrue();
    List<Book> findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(String title, String author);
    List<Book> findByCategoryNameIgnoreCase(String categoryName);

    @Query("SELECT b FROM Book b WHERE b.averageRating IS NOT NULL ORDER BY b.averageRating DESC")
    List<Book> findTopRated(Pageable pageable);

    @Query("SELECT b FROM Book b ORDER BY b.createdAt DESC")
    List<Book> findNewest(Pageable pageable);
}
