import { Form, Link, useActionData, useNavigation } from 'react-router-dom';
import { conditions, genres } from '../data/bookOptions';

function AddBookPage() {
  const navigation = useNavigation();
  const data = useActionData();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <section className="add-book-page">
      <div className="add-book-header">
        <h1>Share a Book</h1>
        <p>Add a book to your neighborhood's collection!</p>
      </div>

      <Form method="POST" className="add-book-form">

        <div className="form-control">
          <label htmlFor="title">Book Title</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="form-control">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            placeholder="Enter author name"
            required
          />
        </div>

        <div className="form-control">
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

        <div className="form-control">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Tell the community a little about this book..."
          />
        </div>

        <div className="form-control">
          <label htmlFor="coverImageURL">Book Cover Image URL</label>
          <input
            type="url"
            id="coverImageURL"
            name="coverImageURL"
            placeholder="https://example.com/book-cover.jpg"
          />
        </div>

        <div className="form-control">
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
          <p className="form-error">{data.message}</p>
        )}

        <div className="form-actions">
          <Link to="/browse_books" className="cancel-button">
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
