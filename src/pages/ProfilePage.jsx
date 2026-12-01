import { Link, useLoaderData, useRouteLoaderData } from 'react-router-dom';
import BookCard from '../components/BookCard.jsx';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  const books = useRouteLoaderData('root');
  const user = useLoaderData();

  const favoriteIds = Object.values(user.favorites || {});

  const favoriteBooks = books.filter(book =>
    favoriteIds.includes(book.id)
  );

  const waitlist = [];

  return (
    <section className={styles.profilePage}>
      <div className={styles.profileHeader}>
        <h1>My Profile</h1>
        <h2>{user.displayName}</h2>
        <p>{user.email}</p>
      </div>

      <div className={styles.profileSection}>
        <h3>My Book Activity</h3>

        <div className={styles.profileStats}>
          <div className={styles.profileStat}>
            <span>0</span>
            <p>Books Shared</p>
          </div>

          <div className={styles.profileStat}>
            <span>0</span>
            <p>Books Borrowed</p>
          </div>

          <div className={styles.profileStat}>
            <span>{favoriteBooks.length || 0}</span>
            <p>Books Favorited</p>
          </div>
        </div>
      </div>

      <div className={styles.profileSection}>
        <h3>My Favorites</h3>

        {favoriteBooks.length > 0 ? (
          <div className={styles.favoriteBooksGrid}>
            {favoriteBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                includeLink={false}
                compact={true}
              />
            ))}
          </div>
        ) : (
          <p>You haven't added any favorite books yet.</p>
        )}

      </div>

      <div className={styles.profileSection}>
        <h3>My Waitlist</h3>

        {waitlist.length > 0 ? (
          <div className={styles.favoriteBooksGrid}>
            {waitlist.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                includeLink={false}
                compact={true}
              />
            ))}
          </div>
        ) : (
          <p>You are not waiting for any books.</p>
        )}
      </div>

      <div className={styles.profileActions}>
        <Link to="/browse_books/add" >
          Add a Book
        </Link>
        <Link to="/browse_books" className={styles.secondary}>
          Browse Books
        </Link>
      </div>
    </section>
  );
}

export default ProfilePage;
