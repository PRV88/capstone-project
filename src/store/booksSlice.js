import { createSlice } from "@reduxjs/toolkit";
import { MOCK_BOOKS } from "../data/mockBooks";

const initialState = {
  books: MOCK_BOOKS,
  selectedCategory: "All",
  searchQuery: "",
  selectedLanguage: "All",
  selectedFormat: "All",
  priceRange: "All",
  sortBy: "Relevance"
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setLanguageFilter: (state, action) => {
      state.selectedLanguage = action.payload;
    },
    setFormatFilter: (state, action) => {
      state.selectedFormat = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    addReview: (state, action) => {
      const { bookId, review } = action.payload;
      const book = state.books.find((b) => b.id === bookId);
      if (book) {
        if (!book.reviews) book.reviews = [];
        book.reviews.unshift(review);
        book.reviewCount = (book.reviewCount || 0) + 1;
      }
    }
  }
});

export const {
  setCategory,
  setSearchQuery,
  setLanguageFilter,
  setFormatFilter,
  setPriceRange,
  setSortBy,
  addReview
} = booksSlice.actions;

export default booksSlice.reducer;
