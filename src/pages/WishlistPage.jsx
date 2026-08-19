import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import BookCard from "../components/books/BookCard";
import { Heart, BookOpen } from "lucide-react";

export default function WishlistPage() {
  const wishlistItems = useSelector((state) => state.wishlist.items);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Heart className="w-7 h-7 text-pink-500 fill-pink-500" />
            My Wishlist ({wishlistItems.length})
          </h1>
          {wishlistItems.length > 0 && (
            <Link to="/catalogue" className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              Explore More Books
            </Link>
          )}
        </div>

        {wishlistItems.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center my-8 max-w-md mx-auto shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-pink-500/10 text-pink-400 flex items-center justify-center mx-auto mb-4 border border-pink-500/20">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-bold text-white mb-1">Your wishlist is empty</h2>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Save your favorite books to read or purchase later!
            </p>
            <Link
              to="/catalogue"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs px-6 py-3 rounded-xl inline-block transition-all shadow-lg shadow-blue-600/30"
            >
              Browse Book Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {wishlistItems.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

