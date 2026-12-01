import { Link, useFetcher, useRouteLoaderData, useParams } from 'react-router-dom';
import { conditions, genres } from '../data/bookOptions.js';

function EditBookPage() {
  const { bookId } = useParams();
  const book = useRouteLoaderData('book-detail');
  const fetcher = useFetcher();

  const isSubmitting = fetcher.state === 'submitting';

  return (
    <section>
      <h1>Edit Book</h1>

      <fetcher.Form method="patch" className="edit-book-form">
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
          <p className="error-message">{fetcher.data.message}</p>
        )}

        {fetcher.data?.success && (
          <p>Book updated successfully!</p>
        )}

        <div className="form-actions">
          <Link to={`/browse_books/${bookId}`} className="cancel-button">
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
