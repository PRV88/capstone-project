import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import CataloguePage from "./pages/CataloguePage";
import BookDetailPage from "./pages/BookDetailPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import WishlistPage from "./pages/WishlistPage";
import WritersPage from "./pages/WritersPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CataloguePage />} />
      <Route path="/catalogue" element={<CataloguePage />} />
      <Route path="/books/:id" element={<BookDetailPage />} />
      <Route path="/book/:id" element={<BookDetailPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/writers" element={<WritersPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
