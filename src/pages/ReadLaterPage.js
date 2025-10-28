import React, { useState, useEffect } from "react";
import BookCard from "../components/BookCard/BookCard";
import { getLocalData, saveLocalData } from "../utils/localStorageHelper";

const ReadLaterPage = () => {
  const [savedBooks, setSavedBooks] = useState([]);

  useEffect(() => {
    setSavedBooks(getLocalData("readLater"));
  }, []);

  const handleRemove = (key) => {
    const updated = savedBooks.filter((b) => b.key !== key);
    setSavedBooks(updated);
    saveLocalData("readLater", updated);
  };

  return (
    <div>
      <h2>Read Later</h2>
      <div className="book-list-grid">
        {savedBooks.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            onRemove={() => handleRemove(book.key)}
          />
        ))}
      </div>
    </div>
  );
};

export default ReadLaterPage;
