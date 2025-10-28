import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import CategoryTabs from "../components/CategoryTabs/CategoryTabs";
import BookCard from "../components/BookCard/BookCard";
import Pagination from "../components/Pagination/Pagination";
import BookDetailsModal from "../components/BookDetailsModal/BookDetailsModal";
import "./HomePage.css";

const limit = 20;

function HomePage() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const fetchFor = async (q, cat, pg = 1) => {
    setLoading(true);
    setQuery(q || "");
    setCategory(cat || null);
    setPage(pg || 1);

    try {
      // prefer subject search if category provided
      if (cat) {
        const subUrl = `https://openlibrary.org/search.json?subject=${encodeURIComponent(
          cat
        )}&limit=${limit}&page=${pg}`;
        const resSub = await fetch(subUrl);
        const dataSub = await resSub.json();
        if (dataSub && dataSub.docs && dataSub.docs.length > 0) {
          setBooks(dataSub.docs.slice(0, limit));
          setTotal(dataSub.numFound || dataSub.docs.length || 0);
          return;
        }
        // fallback to title/term search with the category text
        const fallbackUrl = `https://openlibrary.org/search.json?q=${encodeURIComponent(
          cat
        )}&limit=${limit}&page=${pg}`;
        const resFb = await fetch(fallbackUrl);
        const dataFb = await resFb.json();
        setBooks(dataFb.docs.slice(0, limit));
        setTotal(dataFb.numFound || dataFb.docs.length || 0);
        return;
      }

      // no category -> title search
      const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(
        q || ""
      )}&limit=${limit}&page=${pg}`;
      const res = await fetch(url);
      const data = await res.json();
      setBooks(data.docs.slice(0, limit));
      setTotal(data.numFound || data.docs.length || 0);
    } catch (err) {
      console.error("Fetch error", err);
      setBooks([]);
      setTotal(0);
    } finally {
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    // initial default category e.g., Fiction
    fetchFor("", "Fiction", 1);
  }, []);

  return (
    <div className="home-layout">
      <div className="main-col">
        <SearchBar onSearch={(q) => fetchFor(q, null, 1)} />
        <CategoryTabs
          onSelectCategory={(cat, pg) => fetchFor("", cat, pg || 1)}
        />

        <div className="results-meta">
          <p>
            {loading
              ? "Loading..."
              : `Showing ${books.length} of ${total} results`}
          </p>
        </div>

        <div className="books-grid">
          {books.map((b) => (
            <BookCard
              key={b.key}
              book={b}
              onOpenModal={(bk) => setSelectedBook(bk)}
            />
          ))}
        </div>

        {total > limit && (
          <Pagination
            page={page}
            total={total}
            limit={limit}
            onPageChange={(p) => fetchFor(query, category, p)}
          />
        )}
      </div>

      <div className="side-col">
        <div className="card side-card">
          <h4>Tip</h4>
          <p>
            Click any book to view details. Click ❤️ to save to Read Later, or
            view Recent / Read Later from nav.
          </p>
        </div>
      </div>

      {selectedBook && (
        <BookDetailsModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
}

export default HomePage;
