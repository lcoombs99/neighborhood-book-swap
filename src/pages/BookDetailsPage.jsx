
import {
  Form,
  Link,
  useFetcher,
  useLoaderData,
  useNavigation,
  useNavigate,
  useRouteLoaderData
} from 'react-router-dom';

import styles from './BookDetailsPage.module.css';
import useAuth from '../hooks/useAuth';
import BookReviews from '../components/BookReviews.jsx';
import ReviewForm from '../components/ReviewForm.jsx';

function BookDetailsPage() {
  const book = useRouteLoaderData('book-detail');
  const navigate = useNavigate();
  const { favoriteIds = [], reviews = [] } = useLoaderData();
  const navigation = useNavigation();
  const isDeleting = navigation.state === 'submitting';

  const fetcher = useFetcher();
  const favoriteFetcher = useFetcher();

  const { user, isLoading } = useAuth();

  const isFavorite = favoriteIds.includes(book.id);

  const existingReview = reviews.find(
    (review) => review.userId === user?.uid
  );

  const statusClasses = {
    Available: styles.available,
    Borrowed: styles.borrowed
  };

  function returnHandler() {
    navigate('..');
  }

  const statusClass = statusClasses[book.status] || '';

  return (
    <section className={styles.bookDetails}>

      <div className={styles.bookDetailsHeader}>
        <button type="button" onClick={returnHandler}>
          &lt; Return
        </button>

        <div>
          <h1>{book.title}</h1>
          <p className={styles.bookAuthor}>By: {book.author}</p>
        </div>

        <span className={`${styles.statusBadge} ${statusClass}`}>
          {book.status}
        </span>
      </div>

      {!isLoading && user && (
        <div className={styles.favoriteSection}>
          <favoriteFetcher.Form method="post">
            <input
              type="hidden"
              name="intent"
              value={isFavorite ? 'removeFavorite' : 'addFavorite'}
            />

            <button
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              type="submit"
              className={styles.favoriteButton}
              disabled={favoriteFetcher.state !== 'idle'}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              aria-pressed={isFavorite}
            >
              {favoriteFetcher.state === 'submitting'
                ? '…'
                : isFavorite
                  ? '♥'
                  : '♡'}
            </button>
          </favoriteFetcher.Form>

          {favoriteFetcher.data?.message && (
            <p>{favoriteFetcher.data.message}</p>
          )}
        </div>
      )}

      <div className={styles.bookDetailsContent}>

        {book.coverImageURL ? (
          <img
            src={book.coverImageURL}
            alt={`Cover of ${book.title}`}
            className={styles.bookCover}
          />
        ) : (
          <div className={styles.bookCoverPlaceholder}>
            No cover available
          </div>
        )}

        <div className={styles.bookInformation}>

          <div className={styles.bookMetadata}>
            <p><strong>Genre:</strong> {book.genre}</p>
            <p><strong>Condition:</strong> {book.condition}</p>
          </div>

          <h3>About This Book</h3>

          <p className={styles.bookDescription}>
            {book.description || 'No description provided.'}
          </p>

          {/* Borrow and return controls */}
          {isLoading ? (
            <p>Checking authentication...</p>
          ) : !user ? (
            <p>
              <Link to="/authentication?mode=login">
                Login
              </Link>{' '}
              to borrow this book.
            </p>
          ) : book.status === 'Available' ? (
            <fetcher.Form method="post">
              <input type="hidden" name="intent" value="borrow" />

              <button
                type="submit"
                disabled={fetcher.state !== 'idle'}
              >
                {fetcher.state === 'submitting' ? 'Borrowing...' : 'Borrow'}
              </button>
            </fetcher.Form>
          ) : book.currentBorrowerId === user.uid ? (
            <fetcher.Form method="post">
              <input type="hidden" name="intent" value="return" />

              <button
                type="submit"
                disabled={fetcher.state !== 'idle'}
              >
                {fetcher.state === 'submitting' ? 'Returning...' : 'Return Book'}
              </button>
            </fetcher.Form>
          ) : (
            <button type="button" disabled>
              Currently Unavailable
            </button>
          )}

          {fetcher.data?.message && (
            <p>{fetcher.data.message}</p>
          )}

        </div>
      </div>

      {/* Book reviews */}
      <BookReviews reviews={reviews} />

      {!isLoading && user ? (
        <ReviewForm
          bookId={book.id}
          existingReview={existingReview}
        />
      ) : !isLoading ? (
        <p>
          <Link to="/authentication?mode=login">
            Login
          </Link>{' '}
          to leave a review.
        </p>
      ) : null}

      {!isLoading && user && (
        <div className={styles.bookActions}>

          <Link to="edit" className={styles.editButton}>
            Edit Book
          </Link>

          <Form
            method="delete"
            onSubmit={(event) => {
              if (
                !window.confirm(
                  `Are you sure you want to delete "${book.title}"?`
                )
              ) {
                event.preventDefault();
              }
            }}
          >
            <input type="hidden" name="intent" value="delete" />

            <button type="submit" disabled={isDeleting}>
              {isDeleting ? 'Deleting...' : 'Delete Book'}
            </button>
          </Form>

        </div>
      )}

    </section>
  );
}

export default BookDetailsPage;