import { Form, Link, useNavigation, useNavigate, useLoaderData, useRouteLoaderData } from 'react-router-dom';
import styles from './RequestedBookDetailsPage.module.css';
import ReviewForm from '../../components/ReviewForm';
import useAuth from '../../hooks/useAuth';
import BookReviews from '../../components/BookReviews';

function RequestedBookDetailsPage() {
    const book = useRouteLoaderData('request-detail');

    const navigate = useNavigate();
    const navigation = useNavigation();
    const isDeleteing = navigation.state === 'submitting';
    const { user, isLoading } = useAuth();
    const { reviews = [] } = useLoaderData();

    const existingReview = reviews.find(
        (review) => review.userId === user?.uid
    );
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

            {/* Book reviews section */}
            <section className={styles.reviewSection}>
                <div className={styles.sectionHeader}>
                    <h3>Have you read this book?</h3>
                    <p>Share your thoughts with the community!</p>

                    <BookReviews reviews={reviews} />

                    <div className={styles.reviewFormSection}>
                        {!isLoading && user && (
                            <ReviewForm
                                bookId={book.id}
                                existingReview={existingReview}
                            />
                        )}
                    </div>

                </div>
            </section>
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
                        disabled={isDeleteing}
                    >
                        {isDeleteing ? 'Deleting...' : 'Delete Request'}
                    </button>
                </Form>
            </section>

        </section>
    );
}

export default RequestedBookDetailsPage;
