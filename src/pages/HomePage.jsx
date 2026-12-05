
import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

function HomePage() {
  return (
    <section className={styles.homeSection}>
      <div className={styles.heroContent}>
        <p className={styles.readSection}>
          READ • SHARE • REPEAT
        </p>

        <h1>Neighborhood Book Swap</h1>

        <h2 className={styles.subtitle}>
          Take a book, leave a book.
        </h2>

        <p className={styles.description}>
          Great stories deserve to be shared.
          Discover free books in your community,
          pass along a favorite, and keep the
          joy of reading going.
        </p>

        <Link
          to="/browse_books"
          className={styles.browseButton}
        >
          Explore the Books
        </Link>

        <p className={styles.footerText}>
          A little sharing goes a long way.
        </p>
      </div>
    </section>
  );
}

export default HomePage;
