import React from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WriterProfile from "../components/books/WriterProfile";
import { Feather } from "lucide-react";

export default function WritersPage() {
  const books = useSelector((state) => state.books.books);

  // Unique writers list
  const writersMap = new Map();
  books.forEach((book) => {
    if (!writersMap.has(book.author)) {
      writersMap.set(book.author, {
        author: book.author,
        authorBio: book.authorBio,
        authorAvatar: book.authorAvatar,
        bookCount: 1
      });
    } else {
      const existing = writersMap.get(book.author);
      existing.bookCount += 1;
    }
  });

  const writers = Array.from(writersMap.values());

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
              <Feather className="w-7 h-7 text-blue-500" />
              Featured Authors & Writers
            </h1>
            <p className="text-xs text-slate-400 mt-1">Discover thought leaders, storytellers, and bestselling authors.</p>
          </div>
          <span className="text-xs bg-slate-800 text-slate-300 font-bold px-3 py-1.5 rounded-full border border-slate-700">
            {writers.length} Authors
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {writers.map((writer) => (
            <WriterProfile
              key={writer.author}
              author={writer.author}
              authorBio={writer.authorBio}
              authorAvatar={writer.authorAvatar}
              bookCount={writer.bookCount}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

