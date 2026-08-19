import { createSlice } from "@reduxjs/toolkit";
import { MOCK_BOOKS } from "../data/mockBooks";

const initialCartItems = [
  {
    book: MOCK_BOOKS.find((b) => b.id === "joy-of-minimalism") || MOCK_BOOKS[0],
    quantity: 1
  },
  {
    book: MOCK_BOOKS.find((b) => b.id === "path-to-success") || MOCK_BOOKS[3],
    quantity: 1
  }
];

const initialState = {
  items: initialCartItems,
  couponCode: "SAVE100",
  discount: 100,
  taxRate: 0.12, // 12% tax approximation or fixed
  shippingFee: 0,
  isPaymentModalOpen: false,
  lastOrder: null
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const book = action.payload;
      const existing = state.items.find((item) => item.book.id === book.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ book, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      const bookId = action.payload;
      state.items = state.items.filter((item) => item.book.id !== bookId);
    },
    updateQuantity: (state, action) => {
      const { bookId, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.book.id !== bookId);
      } else {
        const item = state.items.find((i) => i.book.id === bookId);
        if (item) item.quantity = quantity;
      }
    },
    applyCoupon: (state, action) => {
      const code = action.payload?.toUpperCase();
      state.couponCode = code;
      if (code === "SAVE100" || code === "BOOKWORM") {
        state.discount = 100;
      } else if (code === "DISCOUNT50") {
        state.discount = 50;
      } else {
        state.discount = 0;
      }
    },
    setPaymentModalOpen: (state, action) => {
      state.isPaymentModalOpen = action.payload;
    },
    completeOrder: (state, action) => {
      const paymentDetails = action.payload;
      const itemsSubtotal = state.items.reduce(
        (sum, item) => sum + item.book.price * item.quantity,
        0
      );
      const tax = 62;
      const totalAmount = Math.max(0, itemsSubtotal + tax - state.discount);

      state.lastOrder = {
        orderId: "BW-" + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric"
        }),
        items: [...state.items],
        totalAmount,
        paymentDetails
      };
      // Clear cart on successful order
      state.items = [];
      state.isPaymentModalOpen = false;
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyCoupon,
  setPaymentModalOpen,
  completeOrder
} = cartSlice.actions;

export default cartSlice.reducer;
