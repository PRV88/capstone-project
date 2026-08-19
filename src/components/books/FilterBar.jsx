import React from "react";
import { Search } from "lucide-react";

export default function FilterBar({
  searchQuery,
  setSearchQuery,
  selectedFormat,
  setSelectedFormat,
  selectedLanguage,
  setSelectedLanguage,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy
}) {
  return (
    <div className="bg-[#262626] border-b border-[#393939] p-3 sm:p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between font-sans text-xs">
      
      {/* Search Input Box matching Screenshot 2 */}
      <div className="relative flex-1 max-w-md">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search you want to read here"
          className="w-full bg-[#161616] border border-[#393939] text-white placeholder-[#8d8d8d] px-3 py-2 pr-9 text-xs focus:outline-none focus:border-[#0f62fe] rounded-none"
        />
        <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#8d8d8d]" />
      </div>

      {/* Select Dropdowns Grid matching Screenshot 2 */}
      <div className="flex flex-wrap items-center gap-2.5">
        
        {/* Language Select */}
        <div className="flex flex-col">
          <label className="text-[10px] text-[#a8a8a8] mb-0.5">Language</label>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-[#161616] border border-[#393939] text-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0f62fe] rounded-none"
          >
            <option value="All">All</option>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
          </select>
        </div>

        {/* Format Select */}
        <div className="flex flex-col">
          <label className="text-[10px] text-[#a8a8a8] mb-0.5">Format (Paperback, ebook etc)</label>
          <select
            value={selectedFormat}
            onChange={(e) => setSelectedFormat(e.target.value)}
            className="bg-[#161616] border border-[#393939] text-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0f62fe] rounded-none"
          >
            <option value="All">All</option>
            <option value="Paperback">Paperback</option>
            <option value="Hard Cover">Hard Cover</option>
            <option value="eBook">eBook</option>
          </select>
        </div>

        {/* Price Range Select */}
        <div className="flex flex-col">
          <label className="text-[10px] text-[#a8a8a8] mb-0.5">Price Range</label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="bg-[#161616] border border-[#393939] text-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0f62fe] rounded-none"
          >
            <option value="All">All</option>
            <option value="under200">Under ₹200</option>
            <option value="200-400">₹200 - ₹400</option>
            <option value="above400">Above ₹400</option>
          </select>
        </div>

        {/* Sort By Select */}
        <div className="flex flex-col">
          <label className="text-[10px] text-[#a8a8a8] mb-0.5">Sort by</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#161616] border border-[#393939] text-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0f62fe] rounded-none"
          >
            <option value="Relevance">Relevance</option>
            <option value="PriceLowHigh">Price: Low to High</option>
            <option value="PriceHighLow">Price: High to Low</option>
            <option value="Rating">Highest Rating</option>
          </select>
        </div>

      </div>

    </div>
  );
}
