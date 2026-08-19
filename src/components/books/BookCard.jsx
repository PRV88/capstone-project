import React from "react";
import { Link } from "react-router-dom";
import BookCoverGraphic from "./BookCoverGraphic";

export default function BookCard({ book }) {
  return (
    <div className="bg-[#262626] border border-[#393939] p-3 sm:p-4 flex gap-3.5 items-start font-sans hover:border-[#525252] transition-colors rounded-none">
      
      {/* Book Cover Graphic Tile (Left) */}
      <Link to={`/books/${book.id}`} className="shrink-0 group">
        <BookCoverGraphic
          style={book.coverStyle || book.id}
          title={book.title}
          author={book.author}
          className="w-24 sm:w-28 h-36 sm:h-40 shadow-md group-hover:opacity-95 transition-opacity"
        />
      </Link>

      {/* Book Details (Right) */}
      <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch">
        <div>
          {/* Book Title */}
          <Link
            to={`/books/${book.id}`}
            className="text-sm sm:text-base font-bold text-white hover:text-[#78a9ff] transition-colors line-clamp-1 block"
          >
            {book.title}
          </Link>

          {/* Author Link */}
          <p className="text-xs text-[#78a9ff] hover:underline cursor-pointer font-normal mt-0.5">
            by {book.author}
          </p>

          {/* Short Description */}
          <p className="text-[11px] sm:text-xs text-[#c6c6c6] mt-1.5 line-clamp-2 leading-relaxed font-normal">
            {book.description}
          </p>

          {/* Tag Pills matching Screenshot 2 */}
          <div className="flex flex-wrap gap-1.5 mt-2.5 items-center text-[10px]">
            {book.format && (
              <span className="bg-[#393939] text-[#f4f4f4] px-2 py-0.5 font-medium rounded-none">
                {book.format}
              </span>
            )}
            {book.tags && (
              <span className="bg-[#0043ce] text-white px-2 py-0.5 font-medium rounded-none">
                {book.tags.join(", ")}
              </span>
            )}
          </div>
        </div>

        {/* Price & Delivery Line matching Screenshot 2 */}
        <div className="mt-3 pt-2 border-t border-[#393939]/60 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-extrabold text-white">
              ₹{book.price}
            </span>
          </div>
          <span className="text-[10px] text-[#a8a8a8]">
            {book.deliveryDate || "Delivery by Mon, 21 Jul"}
          </span>
        </div>
      </div>

    </div>
  );
}
