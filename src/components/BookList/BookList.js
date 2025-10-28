import React from 'react';
import BookCard from '../BookCard/BookCard';
import './BookList.css';

function BookList({ books }) {
  if (!books.length) {
    return <p className="no-results">No books found. Try a different search.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
}

export default BookList;
