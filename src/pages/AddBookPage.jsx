import { Form, Link, useActionData, useNavigation } from 'react-router-dom';
import { conditions, genres } from '../data/bookOptions';
import useAuth from '../hooks/useAuth';
import styles from './AddBookPage.module.css';

function AddBookPage() {
  const { user, isLoading } = useAuth();
  const navigation = useNavigation();
  const data = useActionData();
  const isSubmitting = navigation.state === 'submitting';

  if (isLoading) {
    return <p>Checking authentication...</p>
  }

  if (!user) {
    return (
      <section className={styles.addBookPage}>
        <div className={styles.addBookHeader}>
          <h1>Login Required</h1>
          <p>You must be logged in to add a book to the collection</p>
          <link to="/authentication?mode=login"> 
            Login to Continue
          </link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.addBookPage}>
      <div className={styles.addBookHeader}>
        <h1>Share a Book</h1>
        <p>Add a book to your neighborhood's collection!</p>
      </div>

      <Form method="POST" className={styles.addBookForm}>

        <div className={styles.formControl}>
          <label htmlFor="title">Book Title</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter book title"
            required
          />
        </div>

        <div className={styles.formControl}>
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            placeholder="Enter author name"
            required
          />
        </div>

        <div className={styles.formControl}>
          <label htmlFor="genre">Genre</label>
          <select
            id="genre"
            name="genre"
            defaultValue=""
            required
          >
            <option value="">Select a genre</option>

            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formControl}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Tell the community a little about this book..."
          />
        </div>

        <div className={styles.formControl}>
          <label htmlFor="coverImageURL">Book Cover Image URL</label>
          <input
            type="url"
            id="coverImageURL"
            name="coverImageURL"
            placeholder="https://example.com/book-cover.jpg"
          />
        </div>

        <div className={styles.formControl}>
          <label htmlFor="condition">Condition</label>
          <select
            id="condition"
            name="condition"
            defaultValue=""
            required
          >
            <option value="">Select a condition</option>

            {conditions.map((condition) => (
              <option key={condition} value={condition}>
                {condition}
              </option>
            ))}
          </select>
        </div>

        {data?.message && (
          <p className={styles.formError}>{data.message}</p>
        )}

        <div className={styles.formActions}>
          <Link to="/browse_books" className={styles.cancelButton}>
            Cancel
          </Link>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding Book...' : 'Add Book'}
          </button>
        </div>

      </Form>
    </section>
  );
}

export default AddBookPage;
