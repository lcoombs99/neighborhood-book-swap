import { Form, Link, useNavigation, useNavigate, useRouteLoaderData } from 'react-router-dom';
import styles from './RequestedBookDetailsPage.module.css';

function RequestedBookDetailsPage() {
    const book = useRouteLoaderData('request-detail');
    console.log(book);
    const navigate = useNavigate();
    const navigation = useNavigation();
    const isDeleting = navigation.state === 'submitting';

    function returnHandler() {
        navigate('..');
    }

    return (
        <section className={styles.bookDetails}>

            <div className={styles.bookDetailsHeader}>
                <button type="button" onClick={returnHandler}>
                    &lt; Back
                </button>

                <div>
                    <h1>{book.title}</h1>
                    <p className={styles.bookAuthor}>By: {book.author}</p>
                </div>
                <div>
                    <Link to="add" className={styles.editButton}>
                       + Share This Book
                    </Link>
                </div>
            </div>

            {/* Add Popularity (show most wanted books?)*/}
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
          <section className={styles.requestManagement}>
            <div>
              <h3>Manage This Request</h3>
              <p>Need to remove this book request?</p>
            </div>

            <Form
              method="delete"
              onSubmit={(event) => {
                if (
                  !window.confirm(
                    `Are you sure you want to delete "${book.title}" request?`
                  )
                ) {
                  event.preventDefault();
                }
              }}
            >
              <input type="hidden" name="intent" value="delete" />

              <button
                type="submit"
                className={styles.deleteButton}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Delete Request'}
              </button>
            </Form>
          </section>

        </section>
    );
}

export default RequestedBookDetailsPage;
