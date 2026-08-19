import { describe, it, expect } from 'vitest';
import booksReducer, {
  setCategory,
  setSearchQuery,
  setLanguageFilter,
  setFormatFilter,
  setPriceRange,
  setSortBy,
  addReview,
} from '../../store/booksSlice';

// Derive a clean initial state by running the reducer with an unknown action
const initialState = booksReducer(undefined, { type: '@@INIT' });

describe('booksSlice', () => {
  describe('setCategory', () => {
    it('U-BKS-01: updates selectedCategory', () => {
      const state = booksReducer(initialState, setCategory('Fiction'));
      expect(state.selectedCategory).toBe('Fiction');
    });

    it('U-BKS-02: resets to All', () => {
      let state = booksReducer(initialState, setCategory('Fiction'));
      state = booksReducer(state, setCategory('All'));
      expect(state.selectedCategory).toBe('All');
    });
  });

  describe('setSearchQuery', () => {
    it('U-BKS-03: updates searchQuery', () => {
      const state = booksReducer(initialState, setSearchQuery('dune'));
      expect(state.searchQuery).toBe('dune');
    });

    it('U-BKS-04: clears searchQuery', () => {
      let state = booksReducer(initialState, setSearchQuery('dune'));
      state = booksReducer(state, setSearchQuery(''));
      expect(state.searchQuery).toBe('');
    });
  });

  describe('setLanguageFilter', () => {
    it('U-BKS-05: updates selectedLanguage', () => {
      const state = booksReducer(initialState, setLanguageFilter('Hindi'));
      expect(state.selectedLanguage).toBe('Hindi');
    });
  });

  describe('setFormatFilter', () => {
    it('U-BKS-06: updates selectedFormat', () => {
      const state = booksReducer(initialState, setFormatFilter('eBook'));
      expect(state.selectedFormat).toBe('eBook');
    });
  });

  describe('setPriceRange', () => {
    it('U-BKS-07: updates priceRange', () => {
      const state = booksReducer(initialState, setPriceRange('under200'));
      expect(state.priceRange).toBe('under200');
    });
  });

  describe('setSortBy', () => {
    it('U-BKS-08: updates sortBy', () => {
      const state = booksReducer(initialState, setSortBy('PriceLowHigh'));
      expect(state.sortBy).toBe('PriceLowHigh');
    });
  });

  describe('addReview', () => {
    const review = { author: 'Alice', rating: 5, text: 'Great read!' };

    it('U-BKS-09: prepends review and increments reviewCount for existing book', () => {
      const firstBook = initialState.books[0];
      const state = booksReducer(initialState, addReview({ bookId: firstBook.id, review }));
      const updated = state.books.find((b) => b.id === firstBook.id);
      expect(updated.reviews[0]).toEqual(review);
      expect(updated.reviewCount).toBe((firstBook.reviewCount || 0) + 1);
    });

    it('U-BKS-10: initialises reviews array when book has none', () => {
      // Strip reviews from first book to simulate no prior reviews
      const bookWithoutReviews = { ...initialState.books[0] };
      delete bookWithoutReviews.reviews;
      const customState = {
        ...initialState,
        books: [bookWithoutReviews, ...initialState.books.slice(1)],
      };
      const state = booksReducer(customState, addReview({ bookId: bookWithoutReviews.id, review }));
      const updated = state.books.find((b) => b.id === bookWithoutReviews.id);
      expect(updated.reviews).toHaveLength(1);
      expect(updated.reviews[0]).toEqual(review);
    });

    it('U-BKS-11: does nothing for a non-existent bookId', () => {
      const state = booksReducer(initialState, addReview({ bookId: 'no-such-book', review }));
      // Books list unchanged
      expect(state.books).toHaveLength(initialState.books.length);
    });
  });
});
