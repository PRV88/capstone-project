import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPaymentModalOpen, completeOrder } from "../../store/cartSlice";
import { CreditCard, Smartphone, Wallet, X, CheckCircle, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BookCoverGraphic from "../books/BookCoverGraphic";

export default function PaymentModal() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isPaymentModalOpen, items, discount } = useSelector((state) => state.cart);

  const [activeTab, setActiveTab] = useState("Credit Card");
  const [cardNumber, setCardNumber] = useState("");
  const [nameOnCard, setNameOnCard] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiry, setExpiry] = useState("");
  const [upiId, setUpiId] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [purchasedItems, setPurchasedItems] = useState([]);

  if (!isPaymentModalOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.book.price * item.quantity, 0);
  const tax = items.length > 0 ? 62 : 0;
  const payableAmount = Math.max(0, subtotal + tax - discount);

  const handlePayNow = (e) => {
    e.preventDefault();
    setPurchasedItems([...items]);
    setIsSuccess(true);
  };

  const handleFinishShopping = () => {
    dispatch(
      completeOrder({
        paymentMethod: activeTab,
        last4: cardNumber.slice(-4) || "4242"
      })
    );
    setIsSuccess(false);
    navigate("/");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto font-sans text-xs">
      
      {/* Dark Blue Pattern Overlay matching Screenshot 5 & 6 */}
      <div
        className="absolute inset-0 bg-[#0c2340]/90 bg-cover bg-center"
        onClick={() => dispatch(setPaymentModalOpen(false))}
      >
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_2px,transparent_2px)] [background-size:24px_24px]" />
        
        {/* Decorative Floating 3D Books Artwork in Background matching Screenshot 5 */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-around opacity-30 overflow-hidden">
          <div className="w-52 h-72 bg-amber-600 rounded-xl transform -rotate-12 blur-[1px]" />
          <div className="w-60 h-80 bg-blue-700 rounded-xl transform rotate-12 blur-[1px]" />
          <div className="w-44 h-60 bg-emerald-700 rounded-xl transform -rotate-45 blur-[1px]" />
        </div>
      </div>

      {/* Modal Dialog Card matching Screenshot 5 & 6 */}
      <div className="relative z-10 w-full max-w-xl bg-[#262626] border border-[#393939] shadow-2xl overflow-hidden rounded-none">
        
        {/* Confirmation Screen matching Screenshot 6 */}
        {isSuccess ? (
          <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-black flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-black" />
            </div>
            
            <h4 className="text-base sm:text-lg font-bold text-white max-w-md leading-snug">
              Your purchase of the following reads is successful
            </h4>

            {/* Purchased Items List matching Screenshot 6 */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-left">
              {purchasedItems.map((item) => (
                <div key={item.book.id} className="bg-[#161616] p-3 border border-[#393939] flex gap-3 items-center">
                  <div className="w-12 h-16 shrink-0">
                    <BookCoverGraphic style={item.book.coverStyle || item.book.id} title={item.book.title} author={item.book.author} className="w-full h-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h5 className="font-bold text-white truncate text-xs">{item.book.title}</h5>
                    <p className="text-[10px] text-[#78a9ff]">by {item.book.author}</p>
                    <p className="text-xs font-bold text-white mt-1">₹{item.book.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleFinishShopping}
              className="bg-[#0f62fe] hover:bg-[#0043ce] text-white font-medium px-6 py-2.5 flex items-center gap-2 transition-colors rounded-none text-xs"
            >
              <span>Continue your Shopping</span>
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div>
            {/* Top Header matching Screenshot 5 */}
            <div className="bg-[#161616] border-b border-[#393939] px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Complete Payment</h3>
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium text-[#c6c6c6]">
                  Payable Amount: <strong className="text-white font-bold text-sm">₹{payableAmount}</strong>
                </span>
                <button
                  onClick={() => dispatch(setPaymentModalOpen(false))}
                  className="text-[#a8a8a8] hover:text-white p-1 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Body matching Screenshot 5 */}
            <div className="flex flex-col sm:flex-row min-h-[280px]">
              
              {/* Left Method Tabs */}
              <div className="w-full sm:w-44 bg-[#161616] border-b sm:border-b-0 sm:border-r border-[#393939] p-2 shrink-0">
                {[
                  { id: "Credit Card", icon: CreditCard },
                  { id: "Debit card", icon: CreditCard },
                  { id: "UPI", icon: Smartphone },
                  { id: "Wallet", icon: Wallet }
                ].map((method) => {
                  const isSelected = activeTab === method.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setActiveTab(method.id)}
                      className={`w-full text-left px-3 py-2.5 text-xs font-semibold flex items-center gap-2 mb-1 transition-colors ${
                        isSelected
                          ? "bg-[#393939] text-white"
                          : "text-[#a8a8a8] hover:text-white hover:bg-[#262626]"
                      }`}
                    >
                      <span>{method.id}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Payment Form matching Screenshot 5 */}
              <form onSubmit={handlePayNow} className="flex-1 p-5 flex flex-col justify-between">
                
                {activeTab === "UPI" ? (
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-[11px] text-[#a8a8a8] mb-1">Enter VPA / UPI ID</label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="username@upi"
                        className="w-full bg-[#161616] border border-[#393939] px-3 py-2 text-white focus:outline-none focus:border-[#0f62fe]"
                        required
                      />
                    </div>
                  </div>
                ) : activeTab === "Wallet" ? (
                  <div className="space-y-3 text-xs">
                    <label className="block text-[11px] text-[#a8a8a8]">Select Wallet</label>
                    <select className="w-full bg-[#161616] border border-[#393939] px-3 py-2 text-white focus:outline-none focus:border-[#0f62fe]">
                      <option>Paytm Wallet</option>
                      <option>Amazon Pay</option>
                      <option>MobiKwik</option>
                    </select>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    
                    {/* Card Number */}
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-[11px] text-[#a8a8a8] mb-1">Card Number</label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="XXXX-XXXX-XXXX-XXXX"
                        className="w-full bg-[#161616] border border-[#393939] px-3 py-2 text-white placeholder-[#6f6f6f] focus:outline-none focus:border-[#0f62fe]"
                        required
                      />
                    </div>

                    {/* Name on Card */}
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-[11px] text-[#a8a8a8] mb-1">Name on Card</label>
                      <input
                        type="text"
                        value={nameOnCard}
                        onChange={(e) => setNameOnCard(e.target.value)}
                        placeholder="Name"
                        className="w-full bg-[#161616] border border-[#393939] px-3 py-2 text-white placeholder-[#6f6f6f] focus:outline-none focus:border-[#0f62fe]"
                        required
                      />
                    </div>

                    {/* CVV */}
                    <div>
                      <label className="block text-[11px] text-[#a8a8a8] mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        placeholder="XXX"
                        className="w-full bg-[#161616] border border-[#393939] px-3 py-2 text-white placeholder-[#6f6f6f] focus:outline-none focus:border-[#0f62fe]"
                        required
                      />
                    </div>

                    {/* Date of Expiry */}
                    <div>
                      <label className="block text-[11px] text-[#a8a8a8] mb-1">Date of Expiry</label>
                      <input
                        type="text"
                        maxLength={7}
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        placeholder="MM/YYYY"
                        className="w-full bg-[#161616] border border-[#393939] px-3 py-2 text-white placeholder-[#6f6f6f] focus:outline-none focus:border-[#0f62fe]"
                        required
                      />
                    </div>

                  </div>
                )}

                {/* Submit Action matching Screenshot 5 */}
                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="bg-[#0f62fe] hover:bg-[#0043ce] text-white font-medium px-6 py-2 flex items-center gap-2 transition-colors text-xs rounded-none"
                  >
                    <span>Pay Now</span>
                    <CreditCard className="w-4 h-4" />
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
