import { API_URL } from '../App.jsx';
import { useLoaderData, Link, useRouteLoaderData } from 'react-router-dom';
import BookCard from '../components/BookCard.jsx';

function ProfilePage() {
  const books = useRouteLoaderData('root');
  const user = useLoaderData();

  const favoriteIds = Object.values(user.favorites || {});

  const favoriteBooks = books.filter(book =>
    favoriteIds.includes(book.id)
  );

  const waitlist = [];

  return (
    <section className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <h2>{user.displayName}</h2>
        <p>{user.email}</p>
      </div>

      <div className="profile-section">
        <h3>My Book Activity</h3>
        <div className="profile-stats">
          <div className="profile-stat">
            <span>{favoriteIds.length}</span>
            <p>Favorites</p>
          </div>

          <div className="profile-stat">
            <span>0</span>
            <p>Books Borrowed</p>
          </div>

          <div className="profile-stat">
            <span>0</span>
            <p>Books Reserved</p>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h3>My Favorites</h3>
        {favoriteBooks.length > 0 ? (
          <div className="favorite-books-grid">
            {favoriteBooks.map((book) => (
              <BookCard key={book.id} book={book} includeLink={false} />
            ))}
          </div>
        ) : (
          <p>You haven't added any favorite books yet.</p>
        )}
      </div>

      <div className="profile-section">
        <h3>My Waitlist</h3>
        {waitlist.length > 0 ? (
          <div className="favorite-books-grid">
            {waitlist.map((book) => (
              <BookCard key={book.id} book={book} includeLink={false} />
            ))}
          </div>
        ) : (
          <p>You are not waiting for any books.</p>
        )}
      </div>

      <div className="profile-actions">
        <Link to="/browse_books/add" className="button">
          Add a Book
        </Link>
        <Link to="/browse_books" className="button button-secondary">
          Browse Books
        </Link>
      </div>
    </section>
  );
}

export default ProfilePage;

// USER PROFILE LOADER
export async function userProfileLoader() {
  // TODO: authenticate user
  // get logged in user's id
  const response = await fetch(
    `${API_URL}/users/user001.json`
  );

  if (response.status === 401) {
    throw new Response(
      JSON.stringify({
        title: 'Unauthorized',
        message: 'Something went wrong while retrieving this user.'
      }),
      { status: 500 }
    );
  }
  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        title: 'Load Error',
        message: 'Something went wrong while retrieving this user.'
      }),
      { status: 500 }
    );
  }

  const data = await response.json();

  if (!data) {
    throw new Response(
      JSON.stringify({
        title: 'User not found',
        message: 'This user may not exist.'
      }),
      { status: 404 }
    );
  }

  return data;
}