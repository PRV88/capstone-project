import { describe, it, expect, beforeEach } from 'vitest';
import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyCoupon,
  setPaymentModalOpen,
  completeOrder,
} from '../../store/cartSlice';

// Minimal book fixture — avoids dependency on MOCK_BOOKS order
const bookA = { id: 'book-a', title: 'Book A', price: 200 };
const bookB = { id: 'book-b', title: 'Book B', price: 300 };

// Start every test with a clean, empty cart (override the preloaded initial state)
const emptyState = {
  items: [],
  couponCode: '',
  discount: 0,
  taxRate: 0.12,
  shippingFee: 0,
  isPaymentModalOpen: false,
  lastOrder: null,
};

describe('cartSlice', () => {
  describe('addToCart', () => {
    it('U-CRT-01: adds a new book with quantity 1', () => {
      const state = cartReducer(emptyState, addToCart(bookA));
      expect(state.items).toHaveLength(1);
      expect(state.items[0]).toMatchObject({ book: bookA, quantity: 1 });
    });

    it('U-CRT-02: increments quantity when book already in cart', () => {
      let state = cartReducer(emptyState, addToCart(bookA));
      state = cartReducer(state, addToCart(bookA));
      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(2);
    });

    it('adds two different books as separate items', () => {
      let state = cartReducer(emptyState, addToCart(bookA));
      state = cartReducer(state, addToCart(bookB));
      expect(state.items).toHaveLength(2);
    });
  });

  describe('removeFromCart', () => {
    it('U-CRT-03: removes the item with the given bookId', () => {
      let state = cartReducer(emptyState, addToCart(bookA));
      state = cartReducer(state, addToCart(bookB));
      state = cartReducer(state, removeFromCart(bookA.id));
      expect(state.items).toHaveLength(1);
      expect(state.items[0].book.id).toBe(bookB.id);
    });

    it('does nothing when bookId is not in cart', () => {
      const state = cartReducer(emptyState, removeFromCart('non-existent'));
      expect(state.items).toHaveLength(0);
    });
  });

  describe('updateQuantity', () => {
    it('U-CRT-04: updates quantity to the given value', () => {
      let state = cartReducer(emptyState, addToCart(bookA));
      state = cartReducer(state, updateQuantity({ bookId: bookA.id, quantity: 5 }));
      expect(state.items[0].quantity).toBe(5);
    });

    it('U-CRT-05: removes item when quantity is set to 0', () => {
      let state = cartReducer(emptyState, addToCart(bookA));
      state = cartReducer(state, updateQuantity({ bookId: bookA.id, quantity: 0 }));
      expect(state.items).toHaveLength(0);
    });

    it('U-CRT-06: removes item when quantity is negative', () => {
      let state = cartReducer(emptyState, addToCart(bookA));
      state = cartReducer(state, updateQuantity({ bookId: bookA.id, quantity: -1 }));
      expect(state.items).toHaveLength(0);
    });
  });

  describe('applyCoupon', () => {
    it('U-CRT-07: SAVE100 gives discount of 100', () => {
      const state = cartReducer(emptyState, applyCoupon('SAVE100'));
      expect(state.discount).toBe(100);
      expect(state.couponCode).toBe('SAVE100');
    });

    it('U-CRT-08: BOOKWORM (lowercase) gives discount of 100', () => {
      const state = cartReducer(emptyState, applyCoupon('bookworm'));
      expect(state.discount).toBe(100);
    });

    it('U-CRT-09: DISCOUNT50 gives discount of 50', () => {
      const state = cartReducer(emptyState, applyCoupon('DISCOUNT50'));
      expect(state.discount).toBe(50);
    });

    it('U-CRT-10: unrecognised coupon gives discount of 0', () => {
      const state = cartReducer(emptyState, applyCoupon('INVALID'));
      expect(state.discount).toBe(0);
    });
  });

  describe('setPaymentModalOpen', () => {
    it('U-CRT-11: sets isPaymentModalOpen to true', () => {
      const state = cartReducer(emptyState, setPaymentModalOpen(true));
      expect(state.isPaymentModalOpen).toBe(true);
    });

    it('U-CRT-12: sets isPaymentModalOpen to false', () => {
      const started = { ...emptyState, isPaymentModalOpen: true };
      const state = cartReducer(started, setPaymentModalOpen(false));
      expect(state.isPaymentModalOpen).toBe(false);
    });
  });

  describe('completeOrder', () => {
    let stateWithItems;
    beforeEach(() => {
      let s = cartReducer(emptyState, addToCart(bookA)); // 200
      s = cartReducer(s, addToCart(bookB));               // 300
      s = cartReducer(s, applyCoupon('SAVE100'));          // discount = 100
      stateWithItems = s;
    });

    it('U-CRT-13: clears items and closes modal after order', () => {
      const state = cartReducer(stateWithItems, completeOrder({ paymentMethod: 'CARD' }));
      expect(state.items).toHaveLength(0);
      expect(state.isPaymentModalOpen).toBe(false);
    });

    it('U-CRT-14: lastOrder.orderId starts with "BW-" and captures items snapshot', () => {
      const state = cartReducer(stateWithItems, completeOrder({ paymentMethod: 'CARD' }));
      expect(state.lastOrder.orderId).toMatch(/^BW-\d+$/);
      expect(state.lastOrder.items).toHaveLength(2);
    });

    it('U-CRT-15: totalAmount = max(0, subtotal + 62 - discount)', () => {
      // subtotal = 200+300=500, tax=62, discount=100 → total=462
      const state = cartReducer(stateWithItems, completeOrder({ paymentMethod: 'CARD' }));
      expect(state.lastOrder.totalAmount).toBe(462);
    });

    it('total never goes below zero when discount exceeds subtotal', () => {
      let s = cartReducer(emptyState, addToCart({ ...bookA, price: 10 })); // subtotal=10
      s = cartReducer(s, applyCoupon('SAVE100')); // discount=100 > subtotal+tax=72
      const state = cartReducer(s, completeOrder({ paymentMethod: 'CARD' }));
      expect(state.lastOrder.totalAmount).toBe(0);
    });
  });
});
