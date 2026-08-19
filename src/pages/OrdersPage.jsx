import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../store/cartSlice";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { CheckCircle2, RotateCcw, Package } from "lucide-react";

export default function OrdersPage() {
  const dispatch = useDispatch();
  const lastOrder = useSelector((state) => state.cart.lastOrder);

  // Mock past orders list
  const sampleOrders = [
    {
      orderId: "BW-849201",
      date: "14 Jul 2026",
      status: "Delivered",
      totalAmount: 470,
      items: [
        {
          book: {
            id: "joy-of-minimalism",
            title: "Joy of Minimalism",
            author: "Daniel Reed",
            price: 149,
            cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
            coverStyle: "yellow",
            tags: ["Non-Fiction", "Self-Help"],
            format: "Paperback"
          },
          quantity: 1
        },
        {
          book: {
            id: "path-to-success",
            title: "The Path to Success",
            author: "James Wright",
            price: 359,
            cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400",
            coverStyle: "teal",
            tags: ["Non-Fiction", "Self-Help"],
            format: "Paperback"
          },
          quantity: 1
        }
      ]
    }
  ];

  const allOrders = lastOrder ? [lastOrder, ...sampleOrders] : sampleOrders;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
              <Package className="w-7 h-7 text-blue-500" />
              My Orders & History
            </h1>
            <p className="text-xs text-slate-400 mt-1">Track past orders, download invoices, and quickly reorder books.</p>
          </div>
          <span className="text-xs bg-slate-800 text-slate-300 font-bold px-3 py-1.5 rounded-full border border-slate-700">
            {allOrders.length} Orders Placed
          </span>
        </div>

        <div className="space-y-6 max-w-4xl">
          {allOrders.map((order) => (
            <div
              key={order.orderId}
              className="glass-panel rounded-3xl overflow-hidden shadow-xl"
            >
              {/* Order Header */}
              <div className="bg-slate-950/60 border-b border-slate-800/80 px-6 py-4 flex flex-wrap items-center justify-between text-xs gap-4">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">ORDER ID</span>
                    <span className="font-extrabold text-white text-sm">{order.orderId}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">DATE</span>
                    <span className="text-slate-200 font-medium">{order.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">TOTAL AMOUNT</span>
                    <span className="font-extrabold text-white text-sm">₹{order.totalAmount}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800/50 px-3.5 py-1.5 rounded-full text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{order.status || "Order Confirmed"}</span>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6 divide-y divide-slate-800/80">
                {order.items.map((item, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {item.book.cover ? (
                        <img 
                          src={item.book.cover} 
                          alt={item.book.title} 
                          className="w-14 h-20 object-cover rounded-xl shadow border border-slate-700/60 shrink-0" 
                        />
                      ) : (
                        <div className="w-14 h-20 bg-blue-900/60 rounded-xl p-1.5 flex flex-col justify-between text-[8px] font-bold text-white shrink-0 border border-blue-500/30">
                          <span>{item.book.tags?.[0] || "BOOK"}</span>
                          <span className="truncate">{item.book.title}</span>
                        </div>
                      )}
                      <div>
                        <Link to={`/books/${item.book.id}`} className="font-bold text-white text-base hover:text-blue-400 transition-colors line-clamp-1">
                          {item.book.title}
                        </Link>
                        <p className="text-xs text-blue-400 font-medium">by {item.book.author}</p>
                        <p className="text-xs text-slate-400 mt-1">Quantity: <strong className="text-slate-200">{item.quantity}</strong> • Price: <strong className="text-white">₹{item.book.price}</strong></p>
                      </div>
                    </div>

                    {/* Buy Again Button */}
                    <button
                      onClick={() => dispatch(addToCart(item.book))}
                      className="bg-slate-900/80 hover:bg-slate-800 text-blue-400 hover:text-white border border-slate-700/80 text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Buy Again</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

