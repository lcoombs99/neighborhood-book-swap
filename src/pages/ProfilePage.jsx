
import { Link, useLoaderData, useRouteLoaderData } from 'react-router-dom';
import BookCard from '../components/BookCard.jsx';
import useUserBooks from '../hooks/useUserBooks.js';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  const books = useRouteLoaderData('root');
  const user = useLoaderData();

  const {
    borrowedBooks,
    favoriteBooks,
    stats
  } = useUserBooks(books, user);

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
            <span>{stats.favorites}</span>
            <p>Favorites</p>
          </div>

          <div className={styles.profileStat}>
            <span>{stats.booksShared}</span>
            <p>Shared</p>
          </div>

          <div className={styles.profileStat}>
            <span>{stats.booksBorrowed}</span>
            <p>Borrowed</p>
          </div>

        </div>
      </div>

      <div className={styles.profileSection}>
        <h3>My Borrowed Books</h3>

        {borrowedBooks.length > 0 ? (
          <div className={styles.favoriteBooksGrid}>
            {borrowedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                includeLink={false}
                compact={true}
              />
            ))}
          </div>
        ) : (
          <p>You aren't currently borrowing any books.</p>
        )}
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

      <div className={styles.profileActions}>
        <Link to="/browse_books/add">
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
