import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RecentSearchesPage from "./pages/RecentSearchesPage";
import ReadLaterPage from "./pages/ReadLaterPage";
import "./App.css";

function App() {
  return (
    <Router>
      <header className="app-header">
        <div className="brand">
          <h1>📚 Book Finder</h1>
        </div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/recent">Recent</Link>
          <Link to="/read-later">Read Later</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recent" element={<RecentSearchesPage />} />
          <Route path="/read-later" element={<ReadLaterPage />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Made for Alex • Powered by Open Library</p>
      </footer>
    </Router>
  );
}

export default App;
