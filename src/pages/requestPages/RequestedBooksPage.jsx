import { useState } from 'react';
import { Link, useRouteLoaderData } from 'react-router-dom';
import BookCard from '../../components/BookCard.jsx';
import BookListFilters from '../../components/BookListFilters.jsx';
import { genres } from '../../data/bookOptions.js';
import styles from '../BrowseBooksPage.module.css'

function RequestedBooksPage() {
    const books = useRouteLoaderData('requested-books');

    const [genre, setGenre] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const booksArray = Array.isArray(books) ? books : [books];

    // count books in each genre
    const genreCounts = genres.reduce((counts, genre) => {
        counts[genre] = booksArray.filter(
            (book) => book?.genre === genre
        ).length;

        return counts;
    }, {});

    // filter list of books
    const filteredBooks = booksArray.filter((book) => {
        const matchesGenre =
            genre === 'all' || book.genre === genre;

        const matchesSearch =
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesGenre && matchesSearch;
    });

    return (
        <section className={styles.browsePage}>
            <h1 className={styles.pageTitle}>Browse Available Books</h1>

            <BookListFilters
                genre={genre}
                setGenre={setGenre}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                genreCounts={genreCounts}
            />

            <p>{filteredBooks.length} books found</p>

            {filteredBooks.length > 0 ? (
                <div className={styles.bookList}>
                    {filteredBooks.map((book) => (
                        <BookCard key={book.id} book={book} includeLink='request'/>
                    ))}
                </div>
            ) : (
                <p>No books match your filters. Try changing your search.</p>
            )}
                <div className={styles.browseActions}>
                    <p>Have a book you would like to see here?</p>
                    <Link to="request" className={styles.addBookLink}>
                        + Request a Book
                    </Link>
                </div>
            
        </section>
    );
}

export default RequestedBooksPage;


