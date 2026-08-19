import React, { useState, useMemo } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import CategorySidebar from "../components/books/CategorySidebar";
import FilterBar from "../components/books/FilterBar";
import BookCard from "../components/books/BookCard";
import { mockBooks } from "../data/mockBooks";

export default function CataloguePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [sortBy, setSortBy] = useState("Relevance");

  // Filtering Logic
  const filteredBooks = useMemo(() => {
    return mockBooks.filter((book) => {
      // Category filter
      if (selectedCategory !== "All") {
        if (selectedCategory === "Self-help" && book.category !== "Self-help") return false;
        if (selectedCategory === "Mystery" && book.category !== "Mystery") return false;
        if (selectedCategory === "Science Fiction" && book.category !== "Science Fiction") return false;
        if (selectedCategory === "Romance" && book.category !== "Romance") return false;
        if (selectedCategory === "Children's" && book.category !== "Children's") return false;
      }

      // Search query filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchTitle = book.title.toLowerCase().includes(query);
        const matchAuthor = book.author.toLowerCase().includes(query);
        const matchDesc = book.description.toLowerCase().includes(query);
        if (!matchTitle && !matchAuthor && !matchDesc) return false;
      }

      // Format filter
      if (selectedFormat !== "All" && book.format !== selectedFormat) return false;

      // Language filter
      if (selectedLanguage !== "All" && book.language !== selectedLanguage) return false;

      // Price filter
      if (priceRange === "under200" && book.price >= 200) return false;
      if (priceRange === "200-400" && (book.price < 200 || book.price > 400)) return false;
      if (priceRange === "above400" && book.price <= 400) return false;

      return true;
    });
  }, [selectedCategory, searchQuery, selectedFormat, selectedLanguage, priceRange]);

  // Group books by section
  const recommended = filteredBooks.filter((b) => b.section === "recommended");
  const bestsellers = filteredBooks.filter((b) => b.section === "bestsellers");
  const launches = filteredBooks.filter((b) => b.section === "launches");

  return (
    <div className="min-h-screen bg-[#161616] text-[#f4f4f4] flex flex-col font-sans">
      <Navbar />

      {/* Main Body with Sidebar + Catalogue Content */}
      <div className="flex-1 flex flex-col sm:flex-row min-h-0">
        
        {/* Left Sidebar matching Screenshot 2 */}
        <CategorySidebar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 bg-[#161616] flex flex-col">
          
          {/* Top Filter Bar */}
          <FilterBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedFormat={selectedFormat}
            setSelectedFormat={setSelectedFormat}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {/* Book Sections Area */}
          <div className="p-4 sm:p-6 space-y-8 flex-1">
            
            {/* Section 1: Recommended for You */}
            {(selectedCategory === "All" || recommended.length > 0) && (
              <section>
                <h2 className="text-base font-bold text-white mb-3">
                  Recommended for You
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(recommended.length > 0 ? recommended : filteredBooks.slice(0, 3)).map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              </section>
            )}

            {/* Section 2: Bestsellers this Month */}
            {(selectedCategory === "All" || bestsellers.length > 0) && (
              <section>
                <h2 className="text-base font-bold text-white mb-3">
                  Bestsellers this Month
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(bestsellers.length > 0 ? bestsellers : filteredBooks.slice(3, 6)).map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              </section>
            )}

            {/* Section 3: New Launches */}
            {(selectedCategory === "All" || launches.length > 0) && (
              <section>
                <h2 className="text-base font-bold text-white mb-3">
                  New Launches
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(launches.length > 0 ? launches : filteredBooks.slice(6, 9)).map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              </section>
            )}

          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}
