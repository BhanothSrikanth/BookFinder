import React, { useState, useEffect } from 'react';
import './BookCard.css';
import { getLocalData, saveLocalData } from '../../utils/localStorageHelper';

function BookCard({ book, onDelete, onOpenModal }) {
  const [saved, setSaved] = useState(false);
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : 'https://via.placeholder.com/150x220?text=No+Cover';

  useEffect(() => {
    const savedBooks = getLocalData('readLater') || [];
    setSaved(savedBooks.some((b) => b.key === book.key));
  }, [book.key]);

  const toggleSave = (e) => {
    e.stopPropagation();
    const savedBooks = getLocalData('readLater') || [];
    let updated;
    if (saved) {
      updated = savedBooks.filter((b) => b.key !== book.key);
    } else {
      updated = [book, ...savedBooks].slice(0, 200);
    }
    saveLocalData('readLater', updated);
    setSaved(!saved);
  };

  const handleCardClick = () => {
    if (typeof onOpenModal === 'function') onOpenModal(book);
  };

  return (
    <div className="book-card" onClick={handleCardClick} role="button" tabIndex={0}>
      <div className="cover-wrap">
        <img src={coverUrl} alt={book.title} />
      </div>

      <div className="card-body">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-authors">{book.author_name?.slice(0, 2).join(', ') || 'Unknown Author'}</p>
        <p className="book-year">{book.first_publish_year || '—'}</p>
      </div>

      <div className="card-actions">
        <button className="save-btn" onClick={toggleSave}>
          {saved ? '💔 Remove' : '❤️ Save'}
        </button>
        {onDelete && (
          <button className="delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(book.key); }}>
            🗑️
          </button>
        )}
      </div>
    </div>
  );
}

export default BookCard;
