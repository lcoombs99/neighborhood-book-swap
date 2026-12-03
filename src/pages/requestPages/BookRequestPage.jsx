import { Form, Link, useActionData, useNavigation } from 'react-router-dom';
import { genres } from '../../data/bookOptions';
import styles from '../AddBookPage.module.css';

function BookRequestPage() {
  const navigation = useNavigation();
  const data = useActionData();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <section className={styles.addBookPage}>
      <div className={styles.addBookHeader}>
        <h1>Request a Book</h1>
        <p>Request a book you would like to see in your neighborhood's collection!</p>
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

        {data?.message && (
          <p className={styles.formError}>{data.message}</p>
        )}

        <div className={styles.formActions}>
          <Link to="../" className={styles.cancelButton}>
            Cancel
          </Link>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending Request...' : 'Request Book'}
          </button>
        </div>

      </Form>
    </section>
  );
}

export default BookRequestPage;