import React from "react";
import { useDispatch } from "react-redux";
import { updateQuantity, removeFromCart } from "../../store/cartSlice";
import BookCoverGraphic from "../books/BookCoverGraphic";
import { Trash2 } from "lucide-react";

export default function CartItemCard({ item }) {
  const dispatch = useDispatch();
  const { book, quantity } = item;

  const handleIncrement = () => {
    dispatch(updateQuantity({ id: book.id, quantity: quantity + 1 }));
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      dispatch(updateQuantity({ id: book.id, quantity: quantity - 1 }));
    } else {
      dispatch(removeFromCart(book.id));
    }
  };

  return (
    <div className="bg-[#262626] border border-[#393939] p-4 flex gap-4 items-start font-sans text-xs">
      
      {/* Cover Tile */}
      <div className="w-24 h-36 shrink-0">
        <BookCoverGraphic style={book.coverStyle || book.id} title={book.title} author={book.author} className="w-full h-full shadow-md" />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-bold text-white">{book.title}</h3>
            <button
              onClick={() => dispatch(removeFromCart(book.id))}
              className="text-[#a8a8a8] hover:text-red-400 p-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-[#78a9ff] mt-0.5">by {book.author}</p>
          <p className="text-xs text-[#c6c6c6] mt-1 line-clamp-2">{book.description}</p>

          <div className="flex flex-wrap gap-1.5 mt-2 text-[10px]">
            {book.format && <span className="bg-[#393939] text-[#f4f4f4] px-2 py-0.5">{book.format}</span>}
            {book.tags && <span className="bg-[#0043ce] text-white px-2 py-0.5">{book.tags.join(", ")}</span>}
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-[#393939] flex items-center justify-between">
          <div>
            <span className="text-sm font-bold text-white">₹{book.price}</span>
            <span className="text-[10px] text-[#a8a8a8] block">{book.deliveryDate || "Delivery by Mon, 21 Jul"}</span>
          </div>

          {/* Stepper matching Screenshot 4: 1 - + */}
          <div className="flex items-center bg-[#161616] border border-[#393939]">
            <button
              onClick={handleDecrement}
              className="px-2.5 py-1 text-white hover:bg-[#393939] transition-colors"
            >
              -
            </button>
            <span className="px-3 py-1 font-bold text-white border-x border-[#393939] text-xs">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="px-2.5 py-1 text-white hover:bg-[#393939] transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
