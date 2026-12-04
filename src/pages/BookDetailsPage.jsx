import { Form, Link, useFetcher, useNavigation, useRouteLoaderData } from 'react-router-dom';
import styles from './BookDetailsPage.module.css';
import useAuth from '../hooks/useAuth';

function BookDetailsPage() {
  const book = useRouteLoaderData('book-detail');
  const navigation = useNavigation();
  const isDeleting = navigation.state === 'submitting';
  const fetcher = useFetcher();
  const {user, isLoading} = useAuth();

  const statusClasses = {
    Available: styles.available,
    Borrowed: styles.borrowed
    // Reserved: styles.reserved
  };

  // TODO: Connect to authenticated user favorites.

  // TODO: Connect Borrow  functionality.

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

      {/* TODO: Authentication - verify user before allowing */}
      <div className={styles.favoriteSection}>
        <button type="button" className={styles.favoriteButton}>
          ♡ Add to Favorites
        </button>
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
            ) : book.currentBorrowerId === user?.uid ? (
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

      {/* TODO: Authentication - verify user before allowing/displaying */}
      <div className={styles.reviewActions}>
        <h3>Have you read this book?</h3>
        <p>Share your thoughts with the community!</p>

        <button type="button">
          + Add a Review
        </button>
      </div>


      {!isLoading && user && (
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
      )}

    </section>
  );
}

export default BookDetailsPage;
