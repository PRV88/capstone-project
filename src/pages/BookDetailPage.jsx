import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { toggleWishlist } from "../store/wishlistSlice";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import BookCoverGraphic from "../components/books/BookCoverGraphic";
import BookCard from "../components/books/BookCard";
import { mockBooks } from "../data/mockBooks";
import { ShoppingCart, Bookmark, ChevronRight, Star, Globe, TrendingUp } from "lucide-react";


export default function BookDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const book = mockBooks.find((b) => b.id === id) || mockBooks[6]; // Default Joy of Minimalism
  const relatedReads = mockBooks.filter((b) => b.id !== book.id).slice(0, 3);

  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewsList, setReviewsList] = useState([
    {
      id: 1,
      name: "John Smith",
      rating: 5,
      comment: "The accordion component delivers large amounts of content in a small space through progressive disclosure. The user gets key details about the underlying content and can choose to expand that content within the constraints of the accordion."
    }
  ]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    setReviewsList([
      { id: Date.now(), name: "You", rating, comment: reviewText },
      ...reviewsList
    ]);
    setReviewText("");
  };

  return (
    <div className="min-h-screen bg-[#161616] text-[#f4f4f4] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Breadcrumb matching Screenshot 3 */}
        <nav className="flex items-center text-xs text-[#a8a8a8] gap-1.5 mb-4">
          <Link to="/" className="hover:text-[#78a9ff]">Home</Link>
          <ChevronRight className="w-3 h-3 text-[#525252]" />
          <span className="hover:text-[#78a9ff] cursor-pointer">Non-Fiction</span>
          <ChevronRight className="w-3 h-3 text-[#525252]" />
          <span className="text-white font-medium">Self Help</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Book Information (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Top Showcase Banner & Book Specs Tile matching Screenshot 3 */}
            <div className="bg-[#262626] border border-[#393939] p-4 sm:p-6">
              
              {/* Graphic Banner Top */}
              <div className="bg-[#f5c518] text-black p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                <div className="w-40 sm:w-48 h-56 shrink-0 shadow-2xl">
                  <BookCoverGraphic style={book.coverStyle || book.id} title={book.title} author={book.author} className="w-full h-full" />
                </div>
                <div className="flex-1 text-xs text-black/90 bg-amber-400/50 p-4 border border-black/20">
                  <p className="italic font-medium mb-2">"{book.quote || "A refreshing path to clarity in a cluttered world."}"</p>
                  <p className="text-[11px] leading-relaxed">
                    {book.description} In {book.title}, {book.author} guides you through practical strategies to declutter your mind, space, and schedule.
                  </p>
                  <div className="mt-3 pt-2 border-t border-black/20 flex justify-between items-center text-[10px] font-mono">
                    <span>ISBN: {book.isbn || "978-0-123456-78-9"}</span>
                    <span className="font-bold">ABC Publishers</span>
                  </div>
                </div>
              </div>

              {/* Title & Actions */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">{book.title}</h1>
                  <p className="text-xs text-[#78a9ff] mb-2 font-normal">by {book.author}</p>
                  <p className="text-xs text-[#c6c6c6] mb-3">{book.description}</p>
                  <p className="text-xs text-[#a8a8a8] mb-3">Published by: <span className="text-[#78a9ff]">{book.publisher || "ABC Publishers"}</span></p>

                  <div className="flex flex-wrap gap-2 text-xs mb-4">
                    <span className="bg-[#393939] text-[#f4f4f4] px-2.5 py-0.5">{book.format}</span>
                    <span className="bg-[#0043ce] text-white px-2.5 py-0.5">{book.tags ? book.tags.join(", ") : "Non-fiction, Self Help"}</span>
                  </div>

                  <div className="mb-4">
                    <span className="text-2xl font-bold text-white">₹{book.price}</span>
                    <p className="text-xs text-[#a8a8a8] mt-0.5">{book.deliveryDate || "Delivery by Mon, 21 Jul"}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons matching Screenshot 3 */}
              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={() => dispatch(addToCart(book))}
                  className="bg-[#0f62fe] hover:bg-[#0043ce] text-white font-medium px-5 py-2 text-xs flex items-center gap-2 transition-colors rounded-none"
                >
                  <span>Add to Cart</span>
                  <ShoppingCart className="w-4 h-4" />
                </button>
                <button
                  onClick={() => dispatch(toggleWishlist(book))}
                  className="bg-[#393939] hover:bg-[#4c4c4c] text-white font-medium px-5 py-2 text-xs flex items-center gap-2 transition-colors rounded-none"
                >
                  <span>Add to Wishlist</span>
                  <Bookmark className="w-4 h-4" />
                </button>

              </div>

              {/* Spec Strip matching Screenshot 3 */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#393939] text-xs text-center text-[#c6c6c6]">
                <div className="flex items-center justify-center gap-2 border-r border-[#393939]">
                  <Globe className="w-4 h-4 text-[#78a9ff]" />
                  <div>
                    <span className="text-[10px] text-[#a8a8a8] block">Language</span>
                    <span className="text-white font-semibold">{book.language || "English"}</span>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 border-r border-[#393939]">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <div>
                    <span className="text-[10px] text-[#a8a8a8] block">Rating</span>
                    <span className="text-white font-semibold">★★★★★</span>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <div>
                    <span className="text-[10px] text-[#a8a8a8] block">Sells</span>
                    <span className="text-white font-semibold">{book.copiesSold || "145 copies sold"}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* About the Writer Tile matching Screenshot 3 */}
            <div className="bg-[#262626] border border-[#393939] p-4 sm:p-6">
              <h3 className="text-sm font-bold text-white mb-4">About the writer</h3>
              <div className="flex items-start gap-4">
                <img
                  src={book.authorImage}
                  alt={book.author}
                  className="w-14 h-14 rounded-full object-cover shrink-0 border border-[#525252]"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{book.author}</h4>
                  <p className="text-xs text-[#c6c6c6] mt-1 leading-relaxed">{book.authorBio}</p>
                </div>
              </div>
            </div>

            {/* Reviews Section matching Screenshot 3 */}
            <div className="bg-[#262626] border border-[#393939] p-4 sm:p-6">
              <h3 className="text-sm font-bold text-white mb-4">Reviews</h3>
              
              {/* Leave Review Form */}
              <form onSubmit={handleReviewSubmit} className="mb-6 space-y-3">
                <div className="flex justify-between items-center text-xs text-[#a8a8a8]">
                  <span>Leave Your Review</span>
                  <span>{reviewText.length}/100</span>
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  maxLength={100}
                  placeholder="Placeholder text"
                  rows={3}
                  className="w-full bg-[#161616] border border-[#393939] text-white p-3 text-xs focus:outline-none focus:border-[#0f62fe] rounded-none resize-none"
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-amber-400 text-base"
                      >
                        {star <= rating ? "★" : "☆"}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="bg-[#0f62fe] hover:bg-[#0043ce] text-white text-xs px-4 py-2 font-medium flex items-center gap-1 rounded-none transition-colors"
                  >
                    <span>Submit</span>
                    <span>→</span>
                  </button>
                </div>
              </form>

              {/* Review Item */}
              <div className="space-y-4 pt-4 border-t border-[#393939]">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="bg-[#161616] p-4 border border-[#393939]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">{rev.name}</span>
                      <div className="text-amber-400 text-xs">{"★".repeat(rev.rating)}</div>
                    </div>
                    <p className="text-xs text-[#c6c6c6] leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* Right Sidebar: Related Reads (4 Cols) matching Screenshot 3 */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold text-white mb-2">Related Reads</h3>
            <div className="space-y-4">
              {relatedReads.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
