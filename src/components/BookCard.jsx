import { Link } from 'react-router-dom';
import styles from './BookCard.module.css';

const BookCard = ({ book, includeLink = 'browse', compact = false }) => {

  return (
    <article className={`${styles.bookCard} ${compact ? styles.compact : ''}`}>

      {book.coverImageURL ? (
        <img
          src={book.coverImageURL}
          alt={`Cover of ${book.title}`}
          className={`${styles.cover} ${compact ? styles.compactCover : ''}`}        />
      ) : (
        <div className={`${styles.coverPlaceholder} ${compact ? styles.compactCover : ''}`}>
          No cover available
        </div>
      )}

      <h4 className={styles.title}>{book.title}</h4>

      <p className={styles.author}>by {book.author}</p>

      {includeLink === 'browse' ? (
        <Link
          to={`/browse_books/${book.id}`}
          className={styles.detailsLink}
        >
          View Book Details
        </Link>
      ):
      (
        <Link
          to={`/requested_books/${book.id}`}
          className={styles.detailsLink}
        >
          View Book Details
        </Link>
      )
      }

    </article>
  );
};

export default BookCard;
