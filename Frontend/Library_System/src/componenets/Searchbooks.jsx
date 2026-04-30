import { useEffect, useRef, useState } from "react";
import { useBooks } from "../context/useBooks";
const OPENLIBRARY_URL = "https://openlibrary.org/search.json";
function SearchBooks() {
  const [query, setQuery] = useState(" ");
  const [books, setBooks] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [addedIds, setAddedIds] = useState(new Set());
  const [heartPop, setHeartPop] = useState(null);
  const abortControllerRef = useRef(null);
  const { addBook, addFavourite, removeFavourite, isFavourite } = useBooks();
  const handleQueryChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length < 3) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      setBooks([]);
      setHasSearched(false);
      setIsSearching(false);
    }
  };
  useEffect(() => {
    const trimmedQuery = query.trim();
    if (trimmedQuery.length < 3) return;
    const debounceTimer = setTimeout(async () => {
      setIsSearching(true);
      if (abortControllerRef.current) abortControllerRef.current.abort();
      abortControllerRef.current = new AbortController();
      try {
        const response = await fetch(
          `${OPENLIBRARY_URL}?q=${encodeURIComponent(trimmedQuery)}&limit=10`,
          { signal: abortControllerRef.current.signal }
        );
        const data = await response.json();
        const books = data.docs.map((book) => ({
          id: book.key,
          title: book.title,
          author: book.author_name?.[0] || "Unknown",
          cover: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
            : null,
        }));
        setBooks(books);
        setHasSearched(true);
      } catch (error) {
        if (error.name !== "AbortError") {
          setBooks([]);
          console.error("Error fetching books:", error);
        }
      } finally {
        setIsSearching(false);
      }
    }, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);
  const handleAdd = async (book) => {
    if (addedIds.has(book.id)) return;
    try {
      await addBook(book);
      setAddedIds((prev) => new Set(prev).add(book.id));
    } catch {
      alert("Failed to add book. Please try again.");
    }
  };
  const handleFavourite = (book) => {
    if (isFavourite(book.id)) {
      removeFavourite(book.id);
    } else {
      addFavourite(book);
      setHeartPop(book.id);
      setTimeout(() => setHeartPop(null), 600);
    }
  };
  return (
    <section className="panel panel-search">
      <div className="panel-heading">
        <p className="panel-kicker">Explore Catalog</p>
        <h2 className="panel-title">Search Books</h2>
      </div>
      <div className="search-bar">
        <input
          className="search-input"
          type="text"
          placeholder="Search by title, author, or topic"
          value={query}
          onChange={handleQueryChange}
        />
      </div>
      <p className="search-status">
        {!query.trim()
          ? "Start typing to search books instantly."
          : isSearching
          ? "Searching books..."
          : hasSearched
          ? `Showing results for "${query.trim()}"`
          : "Type at least 3 characters to search."}
      </p>
      <div
        className="book-grid"
        style={{
          opacity: isSearching ? 0.4 : 1,
          transition: "opacity 0.2s ease",
          pointerEvents: isSearching ? "none" : "auto",
        }}
      >
        {books.map((book, index) => {
          const isAdded = addedIds.has(book.id);
          const fav = isFavourite(book.id);
          const isPopping = heartPop === book.id;
          return (
            <article
              className="book-card search-card"
              key={book.id || `${book.title}-${index}`}
            >
              <div className="book-cover-wrap">
                {book.cover ? (
                  <img
                    className="book-cover"
                    src={book.cover}
                    alt={book.title}
                    loading="lazy"
                  />
                ) : (
                  <div className="book-cover book-cover-fallback">No Cover</div>
                )}
                <button
                  className={`fav-btn ${fav ? "fav-btn--active" : ""} ${isPopping ? "fav-btn--pop" : ""}`}
                  onClick={() => handleFavourite(book)}
                  aria-label={fav ? "Remove from favourites" : "Add to favourites"}
                  title={fav ? "Remove from favourites" : "Add to favourites"}
                >
                  {fav ? "♥" : "♡"}
                </button>
              </div>
              <div className="book-body">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-meta">{book.author || "Unknown author"}</p>
                <button
                  className={isAdded ? "success-button" : "secondary-button"}
                  onClick={() => handleAdd(book)}
                  disabled={isAdded}
                >
                  {isAdded ? "✓ Added" : "Add to Library"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export default SearchBooks;
