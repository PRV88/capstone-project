import React from "react";

const categories = [
  "All",
  "Romance",
  "Mystery",
  "Science Fiction",
  "Fantasy",
  "Historical",
  "Biography",
  "Self-help",
  "Memoir",
  "Travel",
  "Cooking",
  "Children's",
  "Young Adult",
  "Comics & Graphic Novels",
  "Poetry",
  "Drama",
  "Science",
  "Philosophy",
  "Religion",
  "Language Learning"
];

export default function CategorySidebar({ selectedCategory, onSelectCategory }) {
  return (
    <aside className="w-56 sm:w-60 bg-[#161616] border-r border-[#393939] shrink-0 font-sans text-xs select-none">
      <div className="py-2">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`w-full text-left px-4 py-2 flex items-center justify-between text-xs transition-colors ${
                isSelected
                  ? "bg-[#262626] text-white font-bold border-l-2 border-[#0f62fe]"
                  : "text-[#c6c6c6] hover:bg-[#262626]/50 hover:text-white"
              }`}
            >
              <span>{cat}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
