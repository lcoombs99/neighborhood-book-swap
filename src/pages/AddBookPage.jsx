
import { Form, useNavigation, useActionData, redirect } from 'react-router-dom';
import { API_URL } from '../App.jsx';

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
          <select id="genre" name="genre" required defaultValue="">
            <option value="" disabled>Select a genre</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Science Fiction">Science Fiction</option>
            <option value="Mystery">Mystery</option>
            <option value="Romance">Romance</option>
            <option value="Thriller">Thriller</option>
            <option value="Nonfiction">Nonfiction</option>
            <option value="Young Adult">Young Adult</option>
            <option value="Other">Other</option>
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
          <label htmlFor="condition">Book Condition</label>
          <select id="condition" name="condition" required defaultValue="">
            <option value="" disabled>Select condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
        </div>

        {data?.message && (
          <p className="form-error">{data.message}</p>
        )}

        <div className="form-action">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding Book...' : 'Add Book'}
          </button>
        </div>

      </Form>
    </section>
  );
}

export default AddBookPage;


// ADD BOOK ACTION
export async function addBookAction({ request }) {
  const formData = await request.formData();

  //  TODO: Needs Authentication

  // prepare book data for POST
  const bookData = {
    title: formData.get('title')?.trim(),
    author: formData.get('author')?.trim(),
    genre: formData.get('genre'),
    description: formData.get('description')?.trim() || '',
    coverImageURL: formData.get('coverImageURL')?.trim() || '',
    condition: formData.get('condition'),
    status: 'Available',
    addedBy: localStorage.getItem('userId') || 'guest'
  };

  if (!bookData.title || !bookData.author || !bookData.genre) {
    return { message: 'Please complete the required book information.' };
  }
  console.log(bookData);

  try {

    const url = `${API_URL}/books.json`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookData)
    });

    if (!response.ok) {
      return { message: 'Unable to add your book. Please try again.' };
    }

    // Return to Browse Books after successful submission
    return redirect('/browse_books');

  } catch (error) {
    console.log(error);
    return { message: 'Something went wrong while adding your book.' };
  }
}
