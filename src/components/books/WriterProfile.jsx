import React from "react";
import { Feather } from "lucide-react";

export default function WriterProfile({ author, authorBio, authorAvatar, bookCount = 1 }) {
  return (
    <div className="glass-panel rounded-3xl p-5 mt-6 border border-slate-800/80 transition-all duration-300 hover:border-blue-500/40">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Feather className="w-3.5 h-3.5 text-blue-400" />
          About the Author
        </h3>
        <span className="text-[10px] font-bold bg-blue-950/80 text-blue-300 border border-blue-800/50 px-2.5 py-0.5 rounded-full">
          {bookCount} {bookCount === 1 ? "Book" : "Books"} Published
        </span>
      </div>

      <div className="flex items-start gap-4">
        <img
          src={authorAvatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
          alt={author}
          className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-700/80 shadow-lg shrink-0"
        />
        <div>
          <h4 className="font-extrabold text-white text-base sm:text-lg">{author}</h4>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {authorBio}
          </p>
        </div>
      </div>
    </div>
  );
}

