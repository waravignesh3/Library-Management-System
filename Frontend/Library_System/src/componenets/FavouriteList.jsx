import { useState } from "react";
import { useBooks } from "../context/useBooks";
function FavouriteList() {
  const { favourites, removeFavourite } = useBooks();
  const [removing, setRemoving] = useState(null);
  const handleRemove = (id) => {
    setRemoving(id);
    setTimeout(() => {
      removeFavourite(id);
      setRemoving(null);
    }, 350);
  };
  return (
    <section className="fav-page">
      <div className="fav-page-header">
        <div className="fav-header-icon">♥</div>
        <div>
          <p className="panel-kicker">Your Collection</p>
          <h2 className="panel-title">Favourite Books</h2>
        </div>
        <span className="fav-count-badge">{favourites.length}</span>
      </div>
      {favourites.length === 0 ? (
        <div className="fav-empty">
          <div className="fav-empty-icon">♡</div>
          <h3>No favourites yet</h3>
          <p>Click the ♡ heart button on any book to add it here.</p>
        </div>
      ) : (
        <div className="fav-grid">
          {favourites.map((book, index) => (
            <article
              className={`fav-card ${removing === book.id ? "fav-card--removing" : ""}`}
              key={book.id}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="fav-card-glow" />
              <div className="fav-cover-wrap">
                {book.thumbnail ? (
                  <img
                    className="fav-cover"
                    src={book.thumbnail}
                    alt={book.title}
                    loading="lazy"
                  />
                ) : (
                  <div className="fav-cover fav-cover-fallback">
                    <span>📖</span>
                  </div>
                )}
                <div className="fav-badge">♥</div>
              </div>
              <div className="fav-card-body">
                <h3 className="fav-title">{book.title}</h3>
                <p className="fav-authors">
                  {Array.isArray(book.authors)
                    ? book.authors.join(", ")
                    : book.authors || "Unknown author"}
                </p>
                <button
                  className="fav-remove-btn"
                  onClick={() => handleRemove(book.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
export default FavouriteList;
