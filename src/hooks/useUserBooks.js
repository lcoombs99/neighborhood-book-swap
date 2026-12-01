import { useMemo } from 'react';
import { REMOVE_THIS_USER } from '../utils/constants.js';

function useUserBooks(books, user) {
  const favorites = Array.isArray(user.favorites)
    ? user.favorites
    : Object.values(user.favorites || {});

  console.log(favorites);
// useMemo caches our filtered collections until their dependencies change
  const borrowedBooks = useMemo(() => {
    return books.filter(
      (book) => book.currentBorrowerId === REMOVE_THIS_USER
    );
  }, [books]);

  const sharedBooks = useMemo(() => {
    return books.filter(
      (book) => book.addedBy === REMOVE_THIS_USER
    );
  }, [books]);

  const favoriteBooks = useMemo(() => {
    return books.filter(
      (book) => favorites.includes(book.id)
    );
  }, [books, favorites]);

  const stats = {
    booksShared: sharedBooks.length,
    booksBorrowed: borrowedBooks.length,
    favorites: favoriteBooks.length
  };

  return {
    borrowedBooks,
    sharedBooks,
    favoriteBooks,
    stats
  };
}

export default useUserBooks;
