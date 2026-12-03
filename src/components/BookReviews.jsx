
import styles from './BookReviews.module.css';

function BookReviews({ reviews }) {

  return (
    <section className={styles.reviews}>
      <h3>Community Reviews</h3>

      {reviews.length > 0 ? (
        <div className={styles.reviewList}>
          {reviews.map((review) => (
            <article key={review.userId} className={styles.review}>
              <div className={styles.reviewHeader}>
                <strong>{review.userDisplayName}</strong>
                <span>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
              </div>

              <p>{review.comment}</p>

              <small>
                {new Date(review.createdAt).toLocaleDateString()}
              </small>
            </article>
          ))}
        </div>
      ) : (
        <p>No reviews yet. Be the first to review this book!</p>
      )}
    </section>
  );
}

export default BookReviews;
