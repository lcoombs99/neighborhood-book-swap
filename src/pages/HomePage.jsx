import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

function HomePage() {
  return (
    <section className={styles.homeSection}>
      <h1>Neighborhood Book Swap</h1>
      <h3 className={styles.subtitle}>Take a book, leave a book</h3>

      <p className={styles.description}>
        Find free books in your community,
        share your favorites and
        keep great stories in circulation!
      </p>

      <button className={styles.browseButton}>
        <Link to="browse_books">Browse Books</Link>
      </button>
    </section>
  );
}

export default HomePage;
