import React from "react";

export default function BookCoverGraphic({ style, title, author, className = "" }) {
  switch (style) {
    case "yellow":
    case "joy-of-minimalism":
      return (
        <div className={`bg-[#f5c518] text-black p-3 flex flex-col justify-between select-none font-sans border border-amber-600/30 ${className}`}>
          <div>
            <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest block opacity-75">
              NON-FICTION
            </span>
            <h3 className="font-black text-xs sm:text-sm uppercase leading-tight tracking-tight mt-1 text-black">
              THE JOY OF<br />MINIMALISM
            </h3>
          </div>
          
          <div className="my-auto flex justify-center items-center">
            <svg className="w-10 h-10 text-black opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 19h16" strokeLinecap="round" />
            </svg>
          </div>

          <div className="border-t border-black/30 pt-1 text-center">
            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider">{author || "DANIEL REED"}</p>
            <p className="text-[7px] opacity-70 leading-none">Simplify your life for clarity</p>
          </div>
        </div>
      );

    case "art-of-focus":
      return (
        <div className={`bg-[#faf8f5] text-slate-900 p-3 flex flex-col justify-between select-none font-sans border border-slate-300 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-500 block">
              SELF HELP
            </span>
            <h3 className="font-black text-xs sm:text-sm uppercase leading-tight mt-1 text-slate-950">
              THE ART OF<br /><span className="text-red-600">FOCUS</span>
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <div className="w-10 h-10 rounded-full border-2 border-red-600 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full border-2 border-slate-900 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-red-600" />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-300 pt-1 text-center">
            <p className="text-[8px] text-slate-500 font-bold uppercase">How to Prioritize</p>
            <p className="text-[9px] font-black uppercase tracking-wider text-slate-900">{author || "ARJUN PATEL"}</p>
          </div>
        </div>
      );

    case "art-of-learning":
      return (
        <div className={`bg-[#da291c] text-white p-3 flex flex-col justify-between select-none font-sans border border-red-800 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest opacity-80 block">
              SELF HELP
            </span>
            <h3 className="font-black text-xs sm:text-sm uppercase leading-tight mt-1 text-white">
              THE ART<br />OF<br />LEARNING
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <svg className="w-10 h-10 text-yellow-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
          </div>

          <div className="border-t border-white/30 pt-1 text-center">
            <p className="text-[9px] font-black uppercase tracking-wider">{author || "RAJ PATEL"}</p>
          </div>
        </div>
      );

    case "teal":
    case "path-to-success":
      return (
        <div className={`bg-[#1c92a9] text-white p-3 flex flex-col justify-between select-none font-sans border border-teal-700 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest opacity-80 block">
              SELF HELP
            </span>
            <h3 className="font-black text-xs sm:text-sm uppercase leading-tight mt-1 text-white">
              THE PATH TO<br /><span className="text-yellow-300">SUCCESS</span>
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <svg className="w-10 h-10 text-yellow-300" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>

          <div className="border-t border-white/30 pt-1 text-center">
            <p className="text-[9px] font-black uppercase tracking-wider">{author || "JAMES WRIGHT"}</p>
          </div>
        </div>
      );

    case "navy":
    case "midnight-hour":
      return (
        <div className={`bg-[#0c2340] text-white p-3 flex flex-col justify-between select-none font-sans border border-slate-700 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest text-amber-400 block">
              MYSTERY
            </span>
            <h3 className="font-black text-xs sm:text-sm uppercase leading-tight mt-1 text-white">
              THE MIDNIGHT<br />HOUR
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <svg className="w-9 h-9 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>

          <div className="border-t border-white/20 pt-1 text-center">
            <p className="text-[9px] font-black uppercase tracking-wider text-slate-300">{author || "JAMES ADAMS"}</p>
          </div>
        </div>
      );

    case "plum":
    case "beneath-the-stars":
      return (
        <div className={`bg-[#4a154b] text-white p-3 flex flex-col justify-between select-none font-sans border border-purple-800 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest text-pink-300 block">
              ROMANCE
            </span>
            <h3 className="font-black text-xs sm:text-sm leading-tight mt-1 text-pink-100 italic">
              Beneath the<br />Stars
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <svg className="w-9 h-9 text-pink-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <div className="border-t border-white/20 pt-1 text-center">
            <p className="text-[9px] font-black uppercase tracking-wider text-pink-200">{author || "JESSICA MARTIN"}</p>
          </div>
        </div>
      );

    case "space":
    case "final-frontier":
      return (
        <div className={`bg-[#002244] text-white p-3 flex flex-col justify-between select-none font-sans border border-cyan-800 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest text-cyan-400 block">
              SCI-FI
            </span>
            <h3 className="font-black text-xs sm:text-sm uppercase leading-tight mt-1 text-cyan-100">
              THE FINAL<br />FRONTIER
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <svg className="w-9 h-9 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4.5 16.5c-1.5 1.5-1.5 3.5 0 5s3.5 1.5 5 0l12-12c1.5-1.5 1.5-3.5 0-5s-3.5-1.5-5 0l-12 12z" />
              <path d="M15 9l3 3" />
            </svg>
          </div>

          <div className="border-t border-white/20 pt-1 text-center">
            <p className="text-[9px] font-black uppercase tracking-wider text-cyan-300">{author || "LAURA MITCHELL"}</p>
          </div>
        </div>
      );

    case "emerald":
    case "vanishing-house":
      return (
        <div className={`bg-[#1b4d3e] text-white p-3 flex flex-col justify-between select-none font-sans border border-emerald-800 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest text-emerald-300 block">
              HORROR
            </span>
            <h3 className="font-black text-xs sm:text-sm uppercase leading-tight mt-1 text-emerald-100">
              THE VANISHING<br />HOUSE
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <svg className="w-9 h-9 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>

          <div className="border-t border-white/20 pt-1 text-center">
            <p className="text-[9px] font-black uppercase tracking-wider text-emerald-200">{author || "CLARA NELSON"}</p>
          </div>
        </div>
      );

    case "orange":
    case "lost-kitten":
      return (
        <div className={`bg-[#ff6f00] text-white p-3 flex flex-col justify-between select-none font-sans border border-orange-700 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest opacity-90 block">
              CHILDREN
            </span>
            <h3 className="font-black text-xs sm:text-sm leading-tight mt-1 text-white">
              The Lost<br />Kitten
            </h3>
          </div>

          <div className="my-auto flex justify-center items-center">
            <svg className="w-10 h-10 text-yellow-200" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
            </svg>
          </div>

          <div className="border-t border-white/30 pt-1 text-center">
            <p className="text-[9px] font-black uppercase tracking-wider text-yellow-100">{author || "EMILY PARKER"}</p>
          </div>
        </div>
      );

    default:
      return (
        <div className={`bg-[#262626] text-white p-3 flex flex-col justify-between select-none font-sans border border-neutral-700 ${className}`}>
          <div>
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 block">BOOK</span>
            <h3 className="font-black text-xs uppercase leading-tight mt-1">{title}</h3>
          </div>
          <p className="text-[9px] font-bold opacity-80">{author}</p>
        </div>
      );
  }
}
