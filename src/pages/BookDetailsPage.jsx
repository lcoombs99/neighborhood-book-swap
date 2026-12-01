import { useRouteLoaderData } from 'react-router-dom';
import { API_URL } from '../App.jsx';

function BookDetailsPage() {
  const book = useRouteLoaderData("book-detail");

  return (
    <section>
      <h1>{book.title}</h1>
      <p>By: {book.author}</p>
      <p>Status: {book.status}</p>
      {book.status !== 'Available' ? <button>Join Waitlist</button> : <button>Borrow</button>}

      {book.coverImageURL ? (
        <img
          src={book.coverImageURL}
          alt={`Cover of ${book.title}`}
          className="book-cover"
        />
      ) : (
        <div className="book-cover-placeholder">
          No cover available
        </div>
      )}
      <p className="book-description">{book.description}</p>
    </section>
  );
}

export default BookDetailsPage;

// BOOK DETAILS LOADER
export async function bookDetailsLoader({ params }) {
  const response = await fetch(
    `${API_URL}/books/${params.bookId}.json`
  );

  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        title: 'Load Error',
        message: 'Something went wrong while retrieving this book.'
      }),
      { status: 500 }
    );
  }

  const data = await response.json();

  if (!data) {
    throw new Response(
      JSON.stringify({
        title: 'Book not found',
        message: 'This book may have been removed.'
      }),
      { status: 404 }
    );
  }

  return data;
}