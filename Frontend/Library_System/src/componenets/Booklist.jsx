import { useState } from "react";
import { useBooks } from "../context/useBooks";
function BookList() {
  const { savedBooks, removeBook, addFavourite, removeFavourite, isFavourite } = useBooks();
  const [heartPop, setHeartPop] = useState(null);
  const handleFavourite = (book) => {
    const id = book._id;
    if (isFavourite(id)) {
      removeFavourite(id);
    } else {
      addFavourite({ ...book, id });
      setHeartPop(id);
      setTimeout(() => setHeartPop(null), 600);
    }
  };
  return (
    <section className="panel panel-library">
      <div className="panel-heading">
        <p className="panel-kicker">Your Shelf</p>
        <h2 className="panel-title">Saved Books</h2>
      </div>
      <div className="saved-list">
        {savedBooks.length === 0 && (
          <p className="empty-state">No books saved yet. Add some from the search!</p>
        )}
        {savedBooks.map((book, index) => {
          const fav = isFavourite(book._id);
          const isPopping = heartPop === book._id;
          return (
            <article
              className="saved-card"
              key={book._id}
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <div className="book-cover-wrap" style={{ position: "relative" }}>
                {book.thumbnail ? (
                  <img className="saved-cover" src={book.thumbnail} alt={book.title} />
                ) : (
                  <div className="saved-cover saved-cover-fallback">No Cover</div>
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
              <div className="saved-content">
                <h3 className="saved-title">{book.title}</h3>
                <p className="saved-authors">
                  {book.authors?.join(", ") || "Unknown author"}
                </p>
                <div className="card-actions">
                  <button
                    className={`fav-text-btn ${fav ? "fav-text-btn--active" : ""}`}
                    onClick={() => handleFavourite(book)}
                  >
                    {fav ? "♥ Favourited" : "♡ Favourite"}
                  </button>
                  <button className="danger-button" onClick={() => removeBook(book._id)}>
                    Remove
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export default BookList;
