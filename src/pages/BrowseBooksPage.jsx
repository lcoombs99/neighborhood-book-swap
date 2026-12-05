import { useState } from 'react';
import { Link, useRouteLoaderData } from 'react-router-dom';
import BookCard from '../components/BookCard';
import BookListFilters from '../components/BookListFilters.jsx';
import { genres } from '../data/bookOptions.js';
import styles from './BrowseBooksPage.module.css'

function BrowseBooksPage() {
  const booksArray = useRouteLoaderData('root');

  const [availability, setAvailability] = useState('all');
  const [genre, setGenre] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // count books in each genre
  const genreCounts = genres.reduce((counts, genre) => {
    counts[genre] = booksArray.filter(
      (book) => book.genre === genre
    ).length;

    return counts;
  }, {});

  // filter list of books
  const filteredBooks = booksArray.filter((book) => {
    const matchesAvailability =
      availability === 'all' || book.status === availability;

    const matchesGenre =
      genre === 'all' || book.genre === genre;

    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesAvailability && matchesGenre && matchesSearch;
  });

  return (
    <section className={styles.browsePage}>
      <h1 className={styles.pageTitle}>Our Neighborhood Library</h1>

      <BookListFilters
        availability={availability}
        setAvailability={setAvailability}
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
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p>No books match your filters. Try changing your search.</p>
      )}

      <section className={styles.browseActions}>
        <div className={styles.actionCard}>
          <h3>Share a Book</h3>
          <p>
            Have a book you'd like to pass along?
            Add it to our collection and share it with the community.
          </p>
          <Link to="/browse_books/add" className={styles.actionLink}>
            + Share a Book
          </Link>
        </div>

        <div className={styles.actionCard}>
          <h3>Looking for a Book?</h3>
          <p>
            Can't find the book you're hoping to read?
            Let the community know what you're looking for.
          </p>
          <Link to="/browse_books/request" className={styles.actionLink}>
            + Request a Book
          </Link>
        </div>
      </section>
    </section>
  );
}

export default BrowseBooksPage;


