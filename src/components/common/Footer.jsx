import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#161616] border-t border-[#393939] py-4 px-6 text-xs text-[#a8a8a8] select-none font-sans mt-auto">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="flex items-center gap-2 text-[#a8a8a8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#a8a8a8]" />
          Footer
        </span>
        <span className="text-[11px] text-[#6f6f6f]">
          © {new Date().getFullYear()} Book Worm Inc. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
