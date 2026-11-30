import { Link } from 'react-router-dom';

const BookCard = ({ book, includeLink = true }) => {
  return (
    <article className="book-card">
      {book.coverImageURL ? (
        <img
          src={book.coverImageURL}
          alt={`Cover of ${book.title}`}
          className="book-card-cover"
        />
      ) : (
        <div className="book-card-cover-placeholder">
          No cover available
        </div>
      )}
      <h4>{book.title}</h4>
      <p>by {book.author}</p>
      {includeLink && (
        <Link to={`/browse_books/${book.id}`} className="button">
          View Book Details
        </Link>
      )}
    </article>
  );
};

export default BookCard;