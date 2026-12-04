import { Form, Link, useActionData, useNavigation, useRouteLoaderData } from 'react-router-dom';
import { conditions, genres } from '../../data/bookOptions';
import styles from '../AddBookPage.module.css';

function AddRequestedBookPage() {
    const book = useRouteLoaderData('request-detail');
    const navigation = useNavigation();
    const data = useActionData();
    const isSubmitting = navigation.state === 'submitting';

    return (
        <section className={styles.addBookPage}>
            <div className={styles.addBookHeader}>
                <h1>Add a Requested Book</h1>
                <p>Add a requested book to your neighborhood's collection!</p>
            </div>

            <Form method="POST" className={styles.addBookForm}>
                <input type="hidden" name="type" value="requested" />

                <div className={styles.formControl}>
                    <label htmlFor="title">Book Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        defaultValue={book.title}
                        required
                    />
                </div>

                <div className={styles.formControl}>
                    <label htmlFor="author">Author</label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        defaultValue={book.author}
                        required
                    />
                </div>

                <div className={styles.formControl}>
                    <label htmlFor="genre">Genre</label>
                    <select
                        id="genre"
                        name="genre"
                        defaultValue={book.genre}
                        required
                    >
                        <option value="">Select a genre</option>

                        {genres.map((genre) => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={styles.formControl}>
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        rows="4"
                        defaultValue={book.description ? book.description : "Tell the community a little about this book..."}
                    />
                </div>

                <div className={styles.formControl}>
                    <label htmlFor="coverImageURL">Book Cover Image URL</label>
                    <input
                        type="url"
                        id="coverImageURL"
                        name="coverImageURL"
                        defaultValue={book.coverImageURL? book.coverImageURL : "https://example.com/book-cover.jpg"}
                    />
                </div>

                <div className={styles.formControl}>
                    <label htmlFor="condition">Condition</label>
                    <select
                        id="condition"
                        name="condition"
                        defaultValue=""
                        required
                    >
                        <option value="">Select a condition</option>

                        {conditions.map((condition) => (
                            <option key={condition} value={condition}>
                                {condition}
                            </option>
                        ))}
                    </select>
                </div>

                {data?.message && (
                    <p className={styles.formError}>{data.message}</p>
                )}

                <div className={styles.formActions}>
                    <Link to="/requested_books" className={styles.cancelButton}>
                        Cancel
                    </Link>

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Adding Book...' : 'Add Book'}
                    </button>
                </div>

            </Form>
        </section>
    );
}

export default AddRequestedBookPage;
