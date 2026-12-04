import { Form, Link, useFetcher, useNavigation, useNavigate, useRouteLoaderData } from 'react-router-dom';
import styles from '../BookDetailsPage.module.css';
import { REMOVE_THIS_USER } from '../../utils/constants.js';

function RequestedBookDetailsPage() {
    const book = useRouteLoaderData('request-detail');
    console.log(book);
    const navigate = useNavigate();
    const navigation = useNavigation();
    const isDeleting = navigation.state === 'submitting';
    const fetcher = useFetcher();

    const statusClasses = {
        Available: styles.available,
        Borrowed: styles.borrowed
        // Reserved: styles.reserved
    };
    function returnHandler() {
        navigate('..');
    }

    // TODO: Connect to authenticated user favorites.

    // TODO: Connect Borrow  functionality.

    // TODO: Add review submission functionality.

    // const statusClass = statusClasses[book.status] || '';

    return (
        <section className={styles.bookDetails}>

            <div className={styles.bookDetailsHeader}>
                <button type="button" onClick={returnHandler}>
                    &lt; Return
                </button>

                <div>
                    <h1>{book.title}</h1>
                    <p className={styles.bookAuthor}>By: {book.author}</p>
                </div>
                <div>
                    <Link to="add" className={styles.editButton}>
                       + Add This Book
                    </Link>
                </div>
            </div>

            {/* Add Popularity (show most wanted books?)*/}
            {/* TODO: Authentication - verify user before allowing */}
            {/* <div className={styles.favoriteSection}>
        <button type="button" className={styles.favoriteButton}>
          ♡ Add to Favorites
        </button>
      </div> */}

            <div className={styles.bookDetailsContent}>

                {book.coverImageURL ? (
                    <img
                        src={book.coverImageURL}
                        alt={`Cover of ${book.title}`}
                        className={styles.bookCover}
                    />
                ) : (
                    <div className={styles.bookCoverPlaceholder}>
                        No cover available
                    </div>
                )}

                <div className={styles.bookInformation}>

                    <div className={styles.bookMetadata}>
                        <p><strong>Genre:</strong> {book.genre}</p>
                        {/* <p><strong>Condition:</strong> {book.condition}</p> */}
                    </div>

                    <h3>About This Book</h3>

                    <p className={styles.bookDescription}>
                        {book.description || 'No description provided.'}
                    </p>
                </div>
            </div>

            {/* TODO: Authentication - verify user before allowing/displaying */}
            <div className={styles.reviewActions}>
                <h3>Have you read this book?</h3>
                <p>Share your thoughts with the community!</p>

                <button type="button">
                    + Add a Review
                </button>
            </div>

            {/* TODO: Authentication - verify user before allowing/displaying */}
            <div className={styles.bookActions}>

                {/* <Link to="edit" className={styles.editButton}>
                    Edit Book
                </Link> */}

                <Form
                    method="delete"
                    onSubmit={(event) => {
                        if (
                            !window.confirm(`Are you sure you want to delete "${book.title}" request?`)
                        ) {
                            event.preventDefault();
                        }
                    }}
                >
                    <input type="hidden" name="intent" value="delete" />

                    <button type="submit" disabled={isDeleting}>
                        {isDeleting ? 'Deleting...' : 'Delete Request'}
                    </button>
                </Form>

            </div>

        </section>
    );
}

export default RequestedBookDetailsPage;
