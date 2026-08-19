import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./booksSlice";
import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";
import userReducer from "./userSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    user: userReducer
  }
});
