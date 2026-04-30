import { useState } from "react";
import SearchBooks from "./componenets/Searchbooks";
import BookList from "./componenets/Booklist";
import FavouriteList from "./componenets/FavouriteList";
import { BookProvider } from "./context/BookProvider";
import { useBooks } from "./context/useBooks";
import "./App.css";
import { ReactTyped } from "react-typed";
function AppContent() {
  const [activePage, setActivePage] = useState("library");
  const { favourites } = useBooks();
  return (
    <div className="app-shell">
      <div className="app-bg-shape app-bg-shape-one" />
      <div className="app-bg-shape app-bg-shape-two" />
      <div className="app-bg-shape app-bg-shape-three" />
      <header className="hero-section">
        <p className="hero-badge">📚 Smart Reading Hub</p>
        <h1 className="hero-title">Library Management</h1>
        <ReactTyped className="hero-typed"
          strings={["Turning ideas into reality", "Learning new skills", "Read books everywhere", "Your digital bookshelf"]}
          typeSpeed={80}
          backSpeed={50}
          loop
        />
        <p className="hero-text">
          Search books in real time, save them to your collection, and keep your
          digital shelf organised.
        </p>
      </header>
      {/* Navigation */}
      <nav className="app-nav">
        <button
          className={`nav-tab ${activePage === "library" ? "nav-tab--active" : ""}`}
          onClick={() => setActivePage("library")}
        >
          <span className="nav-tab-icon">📚</span>
          Library
        </button>
        <button
          className={`nav-tab ${activePage === "favourites" ? "nav-tab--active" : ""}`}
          onClick={() => setActivePage("favourites")}
        >
          <span className="nav-tab-icon">♥</span>
          Favourites
          {favourites.length > 0 && (
            <span className="nav-badge">{favourites.length}</span>
          )}
        </button>
      </nav>
      <main>
        {activePage === "library" ? (
          <div className="content-grid">
            <SearchBooks />
            <BookList />
          </div>
        ) : (
          <FavouriteList />
        )}
      </main>
    </div>
  );
}
function App() {
  return (
    <BookProvider>
      <AppContent />
    </BookProvider>
  );
}
export default App;
