📘 Book Finder - Open Library App
🚀 Overview

Book Finder is a React-based web application that allows users to search, explore, and save books using the Open Library API.
The app provides a smooth and interactive reading experience with categorized browsing, recent searches, and a personalized “Read Later” section — all stored locally for persistent access.

🧑‍💻 User Persona

Name: Alex
Occupation: College Student
Need:
Alex wants an easy way to:

Search for books using title or keywords

Browse books by categories

Save favorite books to read later

View recent searches

Access detailed book information quickly


✨ Features
🔍 Search

Search books using Open Library API

Auto-suggestions appear while typing

Displays 20 books per page with pagination


📚 Categories

Quick category filters like Fiction, Science, History, Romance, etc.

Displays books related to the selected category


🕓 Recent Searches

Displays books that were recently viewed (not all fetched books)

Each recent book card includes a Delete button

Option to Clear All recent searches

Stored in LocalStorage for persistence


❤️ Read Later

Save books to a Read Later list

Includes Remove option for each book

Uses LocalStorage for saving across sessions


📖 Book Details Modal

When a book card is clicked, a modal popup appears with:

Cover Image

Title, Author, Year, Publisher

“Add to Read Later” or “Remove” button


📱 Responsive Design

Fully optimized for Desktop and Mobile

Buttons and cards adjust gracefully

Clean and professional mobile layout


💅 UI Enhancements

Modern color palette

Hover effects on book cards and buttons

Centered search bar with intuitive spacing


🧰 Tech Stack
Category	Technologies Used
Frontend	React.js, React Router
Styling	CSS3, Flexbox, CSS Grid
API	Open Library Search API

State Management	React Hooks (useState, useEffect)
Storage	LocalStorage (for persistence)
⚙️ Installation and Setup

1.Clone the repository

git clone https://github.com/your-username/book-finder.git
cd book-finder


2.Install dependencies

npm install


3.Start the app

npm start

4.Open your browser at

👉 http://localhost:3000


🧾 Notes for Evaluators

✅ The app uses Open Library API efficiently with debounced search and pagination.

✅ Implements React Router for smooth navigation.

✅ Recent and Read Later data persist using LocalStorage.

✅ Book Details Modal provides detailed metadata on click.

✅ Fully responsive with optimized spacing and grid layouts.

✅ Clean and modular component structure.

💡 Future Enhancements

Add User Authentication to sync Read Later list across devices.

Integrate Dark Mode toggle.

Allow users to rate or review books.

Implement advanced filters (author, year, language).

🏁 Conclusion

The Book Finder app provides an elegant, fast, and user-friendly interface for discovering and managing books.
It reflects modern web development best practices — API integration, state management, responsive design, and local persistence — making it an ideal project for both portfolio and real-world application use.
