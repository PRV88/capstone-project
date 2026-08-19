import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: []
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const book = action.payload;
      const index = state.items.findIndex((item) => item.id === book.id);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(book);
      }
    }
  }
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
