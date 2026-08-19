import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingCart, User, Grid } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="h-12 bg-[#161616] border-b border-[#393939] px-4 sm:px-6 flex items-center justify-between font-sans text-xs select-none sticky top-0 z-50">
      
      {/* Left: Carbon Grid Icon + Logo */}
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2 text-white hover:text-[#78a9ff] transition-colors">
          <Grid className="w-4 h-4 text-white" />
          <span className="font-bold text-sm tracking-tight text-white">Book Worm</span>
        </Link>

        {/* Center Links matching Screenshots 2-6 */}
        <nav className="hidden sm:flex items-center gap-6 text-[#c6c6c6]">
          <Link
            to="/orders"
            className={`hover:text-white transition-colors ${
              location.pathname === "/orders" ? "text-white font-semibold" : ""
            }`}
          >
            My Orders
          </Link>
          <Link
            to="/wishlist"
            className={`hover:text-white transition-colors ${
              location.pathname === "/wishlist" ? "text-white font-semibold" : ""
            }`}
          >
            My Wishlist
          </Link>
          <Link
            to="/writers"
            className={`hover:text-white transition-colors ${
              location.pathname === "/writers" ? "text-white font-semibold" : ""
            }`}
          >
            My Writers
          </Link>
        </nav>
      </div>

      {/* Right: Cart Badge & Profile Icon matching Screenshots 2-6 */}
      <div className="flex items-center gap-4">
        {/* Shopping Cart Icon with Red Badge */}
        <Link to="/checkout" className="relative text-[#c6c6c6] hover:text-white transition-colors p-1">
          <ShoppingCart className="w-4 h-4" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#da291c] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>

        {/* User Profile Avatar */}
        <div className="w-7 h-7 rounded-full bg-[#393939] text-[#c6c6c6] hover:text-white flex items-center justify-center cursor-pointer border border-[#525252]">
          <User className="w-4 h-4" />
        </div>
      </div>

    </header>
  );
}
