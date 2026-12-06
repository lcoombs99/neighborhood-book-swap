import { useState } from 'react';
import { Link, useRouteLoaderData } from 'react-router-dom';
import BookCard from '../../components/BookCard.jsx';
import BookListFilters from '../../components/BookListFilters.jsx';
import { genres } from '../../data/bookOptions.js';
import styles from '../BrowseBooksPage.module.css';

function RequestedBooksPage() {
  const books = useRouteLoaderData('requested-books');

  const [genre, setGenre] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const booksArray = Array.isArray(books) ? books : [books];

  // count books in each genre
  const genreCounts = genres.reduce((counts, genre) => {
    counts[genre] = booksArray.filter(
      (book) => book?.genre === genre
    ).length;

    return counts;
  }, {});

  // filter list of books
  const filteredBooks = booksArray.filter((book) => {
    const matchesGenre =
      genre === 'all' || book.genre === genre;

    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  return (
    <section className={styles.browsePage}>
      <h1 className={styles.pageTitle}>Community Book Requests</h1>

      <BookListFilters
        genre={genre}
        setGenre={setGenre}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        genreCounts={genreCounts}
      />

      <p>{filteredBooks.length} books found</p>

      {filteredBooks.length > 0 ? (
        <div className={styles.bookList}>
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} includeLink="request"/>
          ))}
        </div>
      ) : (
        <p>No books match your filters. Try changing your search.</p>
      )}

      <section className={styles.requestActions}>
        <div className={styles.actionCard}>
          <h3>Looking for a Book?</h3>
          <p>
            Can't find the book you're hoping to read?
            Submit a request and let the community know!
          </p>
          <Link to="/requested_books/request" aria-label='Request-Book' className={styles.actionLink}>
            + Request a Book
          </Link>
        </div>
      </section>

    </section>
  );
}

export default RequestedBooksPage;


