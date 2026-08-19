import { describe, it, expect } from 'vitest';
import wishlistReducer, { toggleWishlist } from '../../store/wishlistSlice';

const bookA = { id: 'book-a', title: 'Book A', price: 200 };
const bookB = { id: 'book-b', title: 'Book B', price: 300 };

const emptyState = { items: [] };

describe('wishlistSlice', () => {
  it('U-WSH-01: adds a book not already in wishlist', () => {
    const state = wishlistReducer(emptyState, toggleWishlist(bookA));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(bookA);
  });

  it('U-WSH-02: removes a book that is already in wishlist', () => {
    let state = wishlistReducer(emptyState, toggleWishlist(bookA));
    state = wishlistReducer(state, toggleWishlist(bookA));
    expect(state.items).toHaveLength(0);
  });

  it('U-WSH-03: add then remove returns empty list (idempotent round-trip)', () => {
    let state = wishlistReducer(emptyState, toggleWishlist(bookA));
    state = wishlistReducer(state, toggleWishlist(bookA));
    expect(state.items).toEqual([]);
  });

  it('U-WSH-04: adding two different books keeps both', () => {
    let state = wishlistReducer(emptyState, toggleWishlist(bookA));
    state = wishlistReducer(state, toggleWishlist(bookB));
    expect(state.items).toHaveLength(2);
    const ids = state.items.map((b) => b.id);
    expect(ids).toContain(bookA.id);
    expect(ids).toContain(bookB.id);
  });

  it('toggling bookB does not affect bookA', () => {
    let state = wishlistReducer(emptyState, toggleWishlist(bookA));
    state = wishlistReducer(state, toggleWishlist(bookB));
    state = wishlistReducer(state, toggleWishlist(bookB)); // remove B
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(bookA.id);
  });
});
