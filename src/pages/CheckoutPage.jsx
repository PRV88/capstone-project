import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import CartItemCard from "../components/checkout/CartItemCard";
import AddressForm from "../components/checkout/AddressForm";
import OrderSummary from "../components/checkout/OrderSummary";
import PaymentModal from "../components/checkout/PaymentModal";
import { ChevronRight } from "lucide-react";

export default function CheckoutPage() {
  const items = useSelector((state) => state.cart.items);

  return (
    <div className="min-h-screen bg-[#161616] text-[#f4f4f4] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Breadcrumb matching Screenshot 4 */}
        <nav className="flex items-center text-xs text-[#a8a8a8] gap-1.5 mb-4">
          <Link to="/" className="hover:text-[#78a9ff]">Home</Link>
          <ChevronRight className="w-3 h-3 text-[#525252]" />
          <span className="hover:text-[#78a9ff] cursor-pointer">Non-Fiction</span>
          <ChevronRight className="w-3 h-3 text-[#525252]" />
          <span className="hover:text-[#78a9ff] cursor-pointer">Self Help</span>
          <ChevronRight className="w-3 h-3 text-[#525252]" />
          <span className="hover:text-[#78a9ff] cursor-pointer">Joy of Minimalism</span>
          <ChevronRight className="w-3 h-3 text-[#525252]" />
          <span className="text-white font-medium">Checkout /</span>
        </nav>

        <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">
          Shopping Cart
        </h1>

        {items.length === 0 ? (
          <div className="bg-[#262626] border border-[#393939] p-12 text-center my-8 max-w-md mx-auto">
            <h2 className="text-base font-bold text-white mb-1">Your cart is empty</h2>
            <p className="text-xs text-[#a8a8a8] mb-6">
              Looks like you haven't added any books to your cart yet.
            </p>
            <Link
              to="/"
              className="bg-[#0f62fe] hover:bg-[#0043ce] text-white font-medium text-xs px-6 py-2.5 inline-block transition-colors rounded-none"
            >
              Explore Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Cart Items & Address Form (8 Cols) matching Screenshot 4 */}
            <div className="lg:col-span-8">
              
              {/* Cart Items List */}
              <div className="space-y-4">
                {items.map((item) => (
                  <CartItemCard key={item.book.id} item={item} />
                ))}
              </div>

              {/* Address Form Section matching Screenshot 4 */}
              <AddressForm />
            </div>

            {/* Right Column: Order Summary (4 Cols) matching Screenshot 4 */}
            <div className="lg:col-span-4">
              <OrderSummary />
            </div>

          </div>
        )}

      </main>

      <PaymentModal />
      <Footer />
    </div>
  );
}
