import { Form, Link, redirect, useNavigation, useRouteLoaderData } from 'react-router-dom';
import { API_URL } from '../App.jsx';

function BookDetailsPage() {
  const book = useRouteLoaderData("book-detail");
  const navigation = useNavigation();
  const isDeleting = navigation.state === 'submitting';

  // TODO: Add To Favorites button. needs logged in user information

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

      <div className="book-actions">
        <Link
          to="edit"
          className="button"
        >
          Edit Book
        </Link>

        <Form
          method="delete"
          onSubmit={(event) => {
            if (!window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
              event.preventDefault();
            }
          }}
        >
          <button type="submit" disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete Book'}
          </button>
        </Form>
      </div>
    </section>
  );
}

export default BookDetailsPage;
