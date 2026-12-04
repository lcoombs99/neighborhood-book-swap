import { useMemo } from 'react';

function useUserBooks(books, user) {
  const userId = user?.uid;

  const favorites = Array.isArray(user?.favorites)
    ? user.favorites
    : Object.values(user.favorites || {});

  const bookList = Array.isArray(books) ? books : [];

// useMemo caches our filtered collections until their dependencies change
  const borrowedBooks = useMemo(() => {
    return bookList.filter(
      (book) => book.currentBorrowerId === userId
    );
  }, [bookList, userId]);

  const sharedBooks = useMemo(() => {
    return bookList.filter(
      (book) => book.addedBy === userId
    );
  }, [bookList, userId]);

  const favoriteBooks = useMemo(() => {
    return bookList.filter(
      (book) => favorites.includes(book.id)
    );
  }, [bookList, favorites]);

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
