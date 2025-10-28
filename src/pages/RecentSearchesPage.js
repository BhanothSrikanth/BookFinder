import React, { useState, useEffect } from "react";
import BookCard from "../components/BookCard/BookCard";
import {
  getLocalData,
  removeRecentBook,
  clearRecentBooks,
} from "../utils/localStorageHelper";
import "./RecentSearchesPage.css";

const RecentSearchesPage = () => {
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    setRecent(getLocalData("recentBooks") || []);
  }, []);

  const handleDelete = (bookKey) => {
    const updated = removeRecentBook(bookKey);
    setRecent(updated);
  };

  const handleClearAll = () => {
    clearRecentBooks();
    setRecent([]);
  };

  return (
    <div className="page-wrap">
      <div className="page-header">
        <h2>Recent Books</h2>
        <div>
          <button className="clear-btn" onClick={handleClearAll}>
            Clear All
          </button>
        </div>
      </div>

      {recent.length === 0 ? (
        <p className="empty-note">
          No recent books yet. Click a book to view its details and add it here.
        </p>
      ) : (
        <div className="recent-grid">
          {recent.map((b) => (
            <BookCard key={b.key} book={b} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentSearchesPage;
