import { Form, Link, useFetcher, useLoaderData, useNavigation, useRouteLoaderData } from 'react-router-dom';
import styles from './BookDetailsPage.module.css';
import { REMOVE_THIS_USER } from '../utils/constants.js';
import BookReviews from '../components/BookReviews.jsx';

function BookDetailsPage() {
  const book = useRouteLoaderData('book-detail');
  const { favoriteIds, reviews } = useLoaderData();
  const navigation = useNavigation();
  const isDeleting = navigation.state === 'submitting';

  const fetcher = useFetcher();
  const favoriteFetcher = useFetcher();

  const isFavorite = favoriteIds.includes(book.id);

  const statusClasses = {
    Available: styles.available,
    Borrowed: styles.borrowed
    // Reserved: styles.reserved
  };

  // TODO: Connect to authenticated user favorites.

  // TODO: Add review submission functionality.

  const statusClass = statusClasses[book.status] || '';

  return (
    <section className={styles.bookDetails}>

      <div className={styles.bookDetailsHeader}>
        <div>
          <h1>{book.title}</h1>
          <p className={styles.bookAuthor}>By: {book.author}</p>
        </div>

        <span className={`${styles.statusBadge} ${statusClass}`}>
          {book.status}
        </span>
      </div>

      {/* TODO: Authentication - verify token user before allowing */}
      <div className={styles.favoriteSection}>
        <favoriteFetcher.Form method="post">
          <input
            type="hidden"
            name="intent"
            value={isFavorite ? 'removeFavorite' : 'addFavorite'}
          />

          <button
            type="submit"
            className={styles.favoriteButton}
            disabled={favoriteFetcher.state !== 'idle'}          >
            {favoriteFetcher.state === 'submitting'
              ? 'Updating...'
              : isFavorite
                ? '♥ Remove from Favorites'
                : '♡ Add to Favorites'}
          </button>
        </favoriteFetcher.Form>

        {favoriteFetcher.data?.message && (
          <p>{favoriteFetcher.data.message}</p>
        )}
      </div>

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

          {/* TODO: Authentication - verify user before allowing/displaying */}
          {/* TODO: REMOVE Hard coded REMOVE ME USER */}
          <div className={styles.borrowSection}>
            {book.status === 'Available' ? (
              <fetcher.Form method="post">
                <input type="hidden" name="intent" value="borrow" />

                <button
                  type="submit"
                  disabled={fetcher.state !== 'idle'}
                >
                  {fetcher.state === 'submitting' ? 'Borrowing...' : 'Borrow'}
                </button>
              </fetcher.Form>
            ) : book.currentBorrowerId === REMOVE_THIS_USER ? (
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
      </div>

      {/* TODO: Authentication - verify user before allowing/displaying */}
      <BookReviews reviews={reviews} />
      <div className={styles.reviewActions}>
        <h3>Have you read this book?</h3>
        <p>Share your thoughts with the community!</p>

        <button type="button">
          + Add a Review
        </button>
      </div>

      {/* TODO: Authentication - verify user before allowing/displaying */}
      <div className={styles.bookActions}>

        <Link to="edit" className={styles.editButton}>
          Edit Book
        </Link>

        <Form
          method="delete"
          onSubmit={(event) => {
            if (
              !window.confirm(`Are you sure you want to delete "${book.title}"?`)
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

    </section>
  );
}

export default BookDetailsPage;
