import { useEffect, useState } from "react";
import API_URL from "../api";
import BookContext from "./BookContext";
export function BookProvider({ children }) {
  const [savedBooks, setSavedBooks] = useState([]);
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favouriteBooks")) || [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await API_URL.get("/");
        setSavedBooks(response.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    fetchBooks();
  }, []);
  useEffect(() => {
    localStorage.setItem("favouriteBooks", JSON.stringify(favourites));
  }, [favourites]);
  const addBook = async (book) => {
    const newBook = {
      title: book.title,
      authors: [book.author || "Unknown"],
      thumbnail: book.cover || "",
    };
    try {
      const response = await API_URL.post("/add", newBook);
      setSavedBooks((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Error adding book:", error);
    }
  };
  const removeBook = async (id) => {
    try {
      await API_URL.delete(`/${id}`);
      setSavedBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (error) {
      console.error("Error removing book:", error);
    }
  };
  const addFavourite = (book) => {
    const favBook = {
      id: book.id || book._id,
      title: book.title,
      authors: book.authors || [book.author || "Unknown"],
      thumbnail: book.thumbnail || book.cover || "",
    };
    setFavourites((prev) => {
      if (prev.some((f) => f.id === favBook.id)) return prev;
      return [...prev, favBook];
    });
  };
  const removeFavourite = (id) => {
    setFavourites((prev) => prev.filter((f) => f.id !== id));
  };
  const isFavourite = (id) => favourites.some((f) => f.id === id);
  return (
    <BookContext.Provider
      value={{ savedBooks, addBook, removeBook, favourites, addFavourite, removeFavourite, isFavourite }}
    >
      {children}
    </BookContext.Provider>
  );
}
