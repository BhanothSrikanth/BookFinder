import React from "react";
import "./Pagination.css";

function Pagination({ page, total, limit, onPageChange }) {
  const totalPages = Math.ceil(total / limit);

  const pages = [];
  for (let i = 1; i <= totalPages && i <= 5; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={p === page ? "active" : ""}
        >
          {p}
        </button>
      ))}
      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
