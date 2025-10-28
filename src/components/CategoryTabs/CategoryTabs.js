import React from "react";
import "./CategoryTabs.css";

const categories = [
  "Fiction",
  "Science",
  "History",
  "Fantasy",
  "Biography",
  "Romance",
  "Mystery",
  "Philosophy",
  "Technology",
  "Art",
];

function CategoryTabs({ onSelectCategory }) {
  return (
    <div className="category-tabs">
      {categories.map((cat) => (
        <button key={cat} onClick={() => onSelectCategory(cat, 1)}>
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;
