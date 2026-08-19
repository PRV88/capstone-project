import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyCoupon, setPaymentModalOpen } from "../../store/cartSlice";
import { CreditCard } from "lucide-react";

export default function OrderSummary() {
  const dispatch = useDispatch();
  const { items, couponCode, discount } = useSelector((state) => state.cart);
  const [inputCoupon, setInputCoupon] = useState(couponCode || "");

  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.book.price * item.quantity, 0);
  const tax = items.length > 0 ? 62 : 0;
  const totalAmount = Math.max(0, subtotal + tax - discount);

  const handleApply = (e) => {
    e.preventDefault();
    dispatch(applyCoupon(inputCoupon));
  };

  return (
    <div className="bg-[#262626] border border-[#393939] overflow-hidden shadow-xl sticky top-16 font-sans">
      
      {/* Decorative Blue Top Banner matching Screenshot 4 */}
      <div className="h-32 bg-[#002244] p-4 relative flex items-center justify-center overflow-hidden border-b border-[#393939]">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:12px_12px]" />
        
        {/* Floating Book Art Graphics matching Screenshot 4 */}
        <div className="relative z-10 flex items-center justify-center gap-3">
          <div className="w-12 h-16 bg-amber-600 rounded-sm transform -rotate-12 border border-amber-400 shadow-md flex flex-col justify-between p-1 text-[7px] text-amber-100 font-bold">
            <span>BOOKS</span>
            <div className="h-6 bg-amber-800/60 rounded-xs" />
          </div>
          <div className="w-14 h-18 bg-blue-600 rounded-sm transform rotate-6 border border-blue-400 shadow-lg flex flex-col justify-between p-1 text-[7px] text-blue-100 font-bold">
            <span>READ</span>
            <div className="h-8 bg-blue-800/60 rounded-xs" />
          </div>
        </div>
      </div>

      {/* Summary Content matching Screenshot 4 */}
      <div className="p-4 sm:p-5 text-xs">
        <h3 className="text-base font-bold text-white mb-4">Grand Total</h3>

        <div className="space-y-3 text-[#c6c6c6]">
          <div className="flex justify-between">
            <span>Price ({totalItemCount} items)</span>
            <span className="font-semibold text-white">₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span>Tax</span>
            <span className="font-semibold text-white">₹{tax.toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery Charges</span>
            <span className="text-emerald-400 font-semibold">Free</span>
          </div>

          {/* Coupon Section matching Screenshot 4 */}
          <form onSubmit={handleApply} className="pt-2 pb-1 flex gap-2">
            <input
              type="text"
              value={inputCoupon}
              onChange={(e) => setInputCoupon(e.target.value)}
              placeholder="Apply Coupon"
              className="flex-1 bg-[#161616] border border-[#393939] px-3 py-1.5 text-xs text-white uppercase placeholder-[#8d8d8d] focus:outline-none focus:border-[#0f62fe]"
            />
            <button
              type="submit"
              className="bg-[#0f62fe] hover:bg-[#0043ce] text-white font-medium px-4 py-1.5 transition-colors"
            >
              Apply
            </button>
          </form>

          {/* Discount */}
          {discount > 0 && (
            <div className="flex justify-between text-emerald-400 font-medium">
              <span>Discount</span>
              <span>-₹{discount}</span>
            </div>
          )}

          {/* Total Amount matching Screenshot 4 */}
          <div className="pt-3 border-t border-[#393939] flex justify-between items-baseline text-sm">
            <span className="font-bold text-white">Total Amount</span>
            <span className="text-xl font-bold text-white">₹{totalAmount}</span>
          </div>
        </div>

        {/* Pay Now Button matching Screenshot 4 */}
        <button
          onClick={() => dispatch(setPaymentModalOpen(true))}
          disabled={items.length === 0}
          className="w-full mt-5 bg-[#0f62fe] hover:bg-[#0043ce] disabled:opacity-50 text-white font-bold py-2.5 flex items-center justify-center gap-2 transition-colors rounded-none shadow-md"
        >
          <span>Pay Now</span>
          <CreditCard className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
