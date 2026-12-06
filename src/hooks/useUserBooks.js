import { useMemo } from 'react';

function useUserBooks(books, user) {
  const userId = user?.uid;

  const favorites = Array.isArray(user?.favorites)
    ? user.favorites
    : Object.values(user.favorites || {});

// useMemo caches our filtered collections until their dependencies change
  const borrowedBooks = useMemo(() => {
    return books.filter(
      (book) => book.currentBorrowerId === userId
    );
  }, [books, userId]);

  const sharedBooks = useMemo(() => {
    return books.filter(
      (book) => book.addedBy === userId
    );
  }, [books, userId]);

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
