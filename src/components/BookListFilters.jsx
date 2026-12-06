import { genres } from '../data/bookOptions';
import styles from './BookListFilters.module.css';

function BookListFilters({ availability, setAvailability, genre, setGenre, searchTerm, setSearchTerm, genreCounts }) {

  return (
    <div className={styles.filters}>
      <input
        type="text"
        aria-label='search-input'
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
{ availability? 
      <select
        value={availability}
        onChange={(e) => setAvailability(e.target.value)}
      >
        <option value="all">All Availability</option>
        <option value="Available">Available</option>
        {/*<option value="Reserved">Reserved</option>*/}
        <option value="Borrowed">Borrowed</option>
      </select>
      :
      <p></p>
}
      <select
        value={genre}
        aria-label='genre-select'
        onChange={(event) => setGenre(event.target.value)}
      >
        <option value="all">All Genres</option>

        {genres.map((genreOption) => (
          <option key={genreOption} value={genreOption}>
            {genreOption} ({genreCounts[genreOption] || 0})
          </option>
        ))}
      </select>
    </div>
  );
}

export default BookListFilters;