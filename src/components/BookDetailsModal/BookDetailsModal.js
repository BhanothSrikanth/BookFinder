import React, { useEffect, useState } from 'react';
import './BookDetailsModal.css';
import { addRecentBook } from '../../utils/localStorageHelper';

function BookDetailsModal({ book, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!book) return;
    // Save clicked book to recentBooks (store minimal useful fields)
    addRecentBook({
      key: book.key,
      title: book.title,
      author_name: book.author_name,
      cover_i: book.cover_i,
      first_publish_year: book.first_publish_year,
    });

    // Try to fetch work details for richer info
    const fetchDetails = async () => {
      setLoading(true);
      try {
        // book.key often looks like "/works/OLxxxxxW"
        const url = `https://openlibrary.org${book.key}.json`;
        const res = await fetch(url);
        if (!res.ok) {
          setDetails(null);
          setLoading(false);
          return;
        }
        const data = await res.json();
        setDetails(data);
      } catch (err) {
        console.error('Failed to fetch work details', err);
        setDetails(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [book]);

  if (!book) return null;

  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : 'https://via.placeholder.com/240x320?text=No+Cover';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <div className="modal-grid">
          <img className="modal-cover" src={coverUrl} alt={book.title} />
          <div className="modal-content">
            <h2>{book.title}</h2>
            <p className="modal-authors">{book.author_name?.join(', ')}</p>
            <p className="modal-year">First Published: {book.first_publish_year || 'N/A'}</p>

            {loading && <p>Loading details...</p>}

            {!loading && details && (
              <>
                {details.description && (
                  <div className="modal-section">
                    <h4>Description</h4>
                    <p>
                      {typeof details.description === 'string'
                        ? details.description
                        : details.description?.value}
                    </p>
                  </div>
                )}
                {details.subjects && (
                  <div className="modal-section">
                    <h4>Subjects</h4>
                    <div className="subject-list">
                      {details.subjects.slice(0, 20).map((s, i) => (
                        <span key={i} className="subject-pill">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {details.links && (
                  <div className="modal-section">
                    <h4>Links</h4>
                    <ul>
                      {details.links.map((l, i) => (
                        <li key={i}><a href={l.url} target="_blank" rel="noreferrer">{l.title || l.url}</a></li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {!loading && !details && (
              <p className="modal-muted">No additional details available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailsModal;
