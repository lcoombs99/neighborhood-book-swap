import { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { API_URL } from '../App.jsx';
import BookCard from '../components/BookCard';
import BookListFilters from '../components/BookListFilters.jsx';

function BrowseBooksPage() {
  const booksArray = useLoaderData();

  const [availability, setAvailability] = useState('all');
  const [genre, setGenre] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Get a list of unique genres from the books
  const genres = [...new Set(booksArray.map((book) => book.genre).filter(Boolean))];

  // Apply filters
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
        genres={genres}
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
    </section>
  );
}

export default BrowseBooksPage;


export async function booksLoader() {
  const response = await fetch(`${API_URL}/books.json`);

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ title: 'Load error', message: 'Unable to load property data' }),
      { status: 500 }
    );
  } else {
    const data = await response.json();

    // convert to array
    const booksArray = Object.entries(data || {}).map(([id, book]) => ({
      id,
      ...book
    }));

    return booksArray;
  }
}