import { Link, useFetcher, useRouteLoaderData, useParams } from 'react-router-dom';
import { conditions, genres } from '../data/bookOptions.js';
import useAuth from '../hooks/useAuth.js';
import styles from './EditBookPage.module.css';

function EditBookPage() {
  const { user, isLoading } = useAuth();
  const { bookId } = useParams();
  const book = useRouteLoaderData('book-detail');
  const fetcher = useFetcher();

  const isSubmitting = fetcher.state === 'submitting';

  if (isLoading) {
    return <p>Checking authentication...</p>
  }

  if (!user) {
    return(
      <section className={styles.editBookPage}>
          <h1>Login Required</h1>
          <p>You must be logged in to edit a book</p>
          <link to="/authentication?mode=login"> 
            Login to Continue
          </link>
      </section>
    )
  }

  return (
    <section className={styles.editBookPage}>
      <h1>Edit Book</h1>

      <fetcher.Form method="patch" className={styles.editBookForm}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          defaultValue={book.title}
          required
        />

        <label htmlFor="author">Author</label>
        <input
          id="author"
          name="author"
          defaultValue={book.author}
          required
        />

        <label htmlFor="genre">Genre</label>
        <select
          id="genre"
          name="genre"
          defaultValue={book.genre}
          required
        >
          <option value="">Select a genre</option>

          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          defaultValue={book.description}
        />

        <label htmlFor="coverImageURL">Cover Image URL</label>
        <input
          id="coverImageURL"
          name="coverImageURL"
          defaultValue={book.coverImageURL}
        />

        <label htmlFor="condition">Condition</label>
        <select
          id="condition"
          name="condition"
          defaultValue={book.condition}
          required
        >
          <option value="">Select a condition</option>

          {conditions.map((condition) => (
            <option key={condition} value={condition}>
              {condition}
            </option>
          ))}
        </select>

        {fetcher.data?.message && (
          <p className={styles.errorMessage}>
            {fetcher.data.message}
          </p>
        )}

        {fetcher.data?.success && (
          <p className={styles.successMessage}>
            Book updated successfully!
          </p>
        )}

        <div className={styles.formActions}>
          <Link
            to={`/browse_books/${bookId}`}
            className={styles.cancelButton}
          >
            Cancel
          </Link>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </fetcher.Form>
    </section>
  );
}

export default EditBookPage;
