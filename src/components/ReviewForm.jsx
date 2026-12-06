import { useState } from 'react';
import { useFetcher } from 'react-router-dom';
import styles from './ReviewForm.module.css';

function ReviewForm({ bookId, existingReview }) {
  const fetcher = useFetcher();
  const [isOpen, setIsOpen] = useState(false);

  const isSuccess =
    fetcher.state === 'idle' &&
    fetcher.data?.message === 'Your review was submitted successfully!';

  const handleClick = () => {
    if (isOpen && !isSuccess) {
      setIsOpen(false);
    } else {
      fetcher.reset();
      setIsOpen(true);
    }
  };

  return (
    <section className={styles.reviewFormSection}>
      {/*<h3>Have you read this book?</h3>*/}
      {/*<p>Share your thoughts with the community!</p>*/}

      <button
        type="button"
        onClick={handleClick}
        aria-label={existingReview
          ? 'editReview'
          : 'addReview'}
      >
        {isOpen && !isSuccess
          ? 'Cancel'
          : existingReview
            ? 'Edit Your Review'
            : '+ Add a Review'}
      </button>

      {isOpen && !isSuccess && (
        <fetcher.Form method="post" className={styles.reviewForm}>

          <input type="hidden" name="intent" value="addReview" />
          <input type="hidden" name="bookId" value={bookId} />

          <label htmlFor="rating">Rating</label>
          <select
            id="rating"
            name="rating"
            aria-label='select-rating'
            defaultValue={existingReview?.rating || ''}
            required
          >
            <option value="" disabled >
              Select a rating
            </option>
            <option value="5">★★★★★ - Excellent</option>
            <option value="4">★★★★ - Very Good</option>
            <option value="3">★★★ - Good</option>
            <option value="2">★★ - Fair</option>
            <option value="1">★ - Poor</option>
          </select>

          <label htmlFor="comment">Your Review (optional)</label>
          <textarea
            id="comment"
            name="comment"
            rows="4"
            aria-label='comment'
            defaultValue={existingReview?.comment || ''}
            placeholder="What did you think of this book?"
          />

          <button
            type="submit"
            disabled={fetcher.state !== 'idle'}
          >
            {fetcher.state === 'submitting'
              ? 'Submitting...'
              : existingReview
                ? 'Update Review'
                : 'Submit Review'}
          </button>

          {fetcher.data?.message && (
            <p>{fetcher.data.message}</p>
          )}
        </fetcher.Form>
      )}
    </section>
  );
}

export default ReviewForm;
