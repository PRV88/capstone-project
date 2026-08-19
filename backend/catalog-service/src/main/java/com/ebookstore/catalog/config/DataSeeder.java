package com.ebookstore.catalog.config;

import com.ebookstore.catalog.entity.*;
import com.ebookstore.catalog.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

/**
 * Seeds the H2 in-memory database with catalogue data matching the UI mock.
 * Runs once on startup. Safe to re-run (checks before inserting).
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final BookRepository     bookRepository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository    brandRepository;

    @Override
    public void run(String... args) {
        if (bookRepository.count() > 0) return;   // already seeded

        // ── Categories ────────────────────────────────────────────
        Category selfHelp  = save(categoryRepository, "Self-help",       "Personal development & productivity");
        Category mystery   = save(categoryRepository, "Mystery",         "Suspense and thriller titles");
        Category romance   = save(categoryRepository, "Romance",         "Love stories and relationships");
        Category sciFi     = save(categoryRepository, "Science Fiction", "Futuristic and speculative fiction");
        Category children  = save(categoryRepository, "Children's",      "Books for young readers");
        Category historical= save(categoryRepository, "Historical",      "History-based fiction and non-fiction");
        Category biography = save(categoryRepository, "Biography",       "Life stories of notable people");

        // ── Brands (publishers) ───────────────────────────────────
        Brand penguin  = saveBrand(brandRepository, "Penguin Books",    null);
        Brand haper    = saveBrand(brandRepository, "HarperCollins",    null);
        Brand random   = saveBrand(brandRepository, "Random House",     null);
        Brand bloomsb  = saveBrand(brandRepository, "Bloomsbury",       null);

        // ── Books ─────────────────────────────────────────────────
        List<Book> books = List.of(
            // Recommended
            book("The Art of Focus",      "Arjun Patel",      "Practical guide to mastering focus & boosting productivity every day.", selfHelp,  penguin,  new BigDecimal("399"), 4.8, true,  "Paperback"),
            book("The Art of Learning",   "Raj Patel",        "Master the mindset and methods for effective lifelong learning.",        selfHelp,  haper,    new BigDecimal("349"), 4.7, true,  "Paperback"),
            book("The Path to Success",   "James Wright",     "A practical guide to achieving goals with clarity and confidence.",     selfHelp,  random,   new BigDecimal("359"), 4.6, true,  "Paperback"),
            // Bestsellers
            book("The Midnight Hour",     "James Adams",      "A haunting tale of a man's journey & the shadows of a forgotten past.", mystery,   bloomsb,  new BigDecimal("299"), 4.9, false, "Paperback"),
            book("Beneath the Stars",     "Jessica Martin",   "A heartwarming tale where two souls discover who you need.",           romance,   penguin,  new BigDecimal("499"), 4.8, false, "Hard Cover"),
            book("The Final Frontier",    "Laura Mitchell",   "A mission to space secrets to change humanity forever.",               sciFi,     random,   new BigDecimal("359"), 4.7, false, "Paperback"),
            // New Launches
            book("The Joy of Minimalism", "Daniel Reed",      "Declutter your life to uncover peace, clarity, and joy.",              selfHelp,  haper,    new BigDecimal("149"), 4.4, false, "Paperback"),
            book("The Vanishing House",   "Clara Nelson",     "A chilling mystery unfolds within a house that disappears.",           mystery,   random,   new BigDecimal("99"),  4.3, false, "eBook"),
            book("The Lost Kitten",       "Emily Parker",     "A heartwarming tale of courage, friendship, and feline adventure.",    children,  penguin,  new BigDecimal("339"), 4.5, false, "Hard Cover"),
            // Extras
            book("Atomic Habits",         "James Clear",      "An easy way to build good habits and break bad ones.",                 selfHelp,  penguin,  new BigDecimal("399"), 4.9, true,  "Paperback"),
            book("Dune",                  "Frank Herbert",    "Epic tale of politics, religion, and survival on Arrakis.",            sciFi,     random,   new BigDecimal("299"), 4.8, true,  "Paperback"),
            book("Sapiens",               "Yuval Noah Harari","A brief history of humankind.",                                        historical,haper,    new BigDecimal("349"), 4.7, true,  "Paperback")
        );

        bookRepository.saveAll(books);
        log.info("DataSeeder: seeded {} books", books.size());
    }

    private static Category save(CategoryRepository repo, String name, String desc) {
        return repo.findByName(name).orElseGet(() ->
                repo.save(Category.builder().name(name).description(desc).build()));
    }

    private static Brand saveBrand(BrandRepository repo, String name, String logoUrl) {
        return repo.findByName(name).orElseGet(() ->
                repo.save(Brand.builder().name(name).logoUrl(logoUrl).build()));
    }

    private static Book book(String title, String author, String desc,
                             Category cat, Brand brand,
                             BigDecimal price, double rating,
                             boolean featured, String format) {
        return Book.builder()
                .title(title).author(author).description(desc)
                .category(cat).brand(brand)
                .price(price).averageRating(rating)
                .featured(featured).stockQty(100)
                .build();
    }
}
