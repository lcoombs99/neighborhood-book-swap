import { useState } from 'react';
import { Link, useRouteLoaderData } from 'react-router-dom';
import BookCard from '../components/BookCard';
import BookListFilters from '../components/BookListFilters.jsx';
import { genres } from '../data/bookOptions.js';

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
    <section>
      <h1>Browse Available Books</h1>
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
        <div className="book-list">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book}/>
          ))}
        </div>
      ) : (
        <p>No books match your filters. Try changing your search.</p>
      )}

      <hr/>

      <div className="browse-actions">
        <p>Have a book you'd like to share with the community?</p>
        <Link to="/browse_books/add" className="button">
          + Add a Book
        </Link>
      </div>
    </section>
  );
}

export default BrowseBooksPage;


