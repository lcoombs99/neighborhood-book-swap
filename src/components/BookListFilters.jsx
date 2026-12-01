function BookListFilters({ availability, setAvailability, genre, setGenre, searchTerm, setSearchTerm, genres }) {

  return (
    <div className="book-filters">
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={availability}
        onChange={(e) => setAvailability(e.target.value)}
      >
        <option value="all">All Availability</option>
        <option value="Available">Available</option>
        <option value="Reserved">Reserved</option>
        <option value="Borrowed">Borrowed</option>
      </select>

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      >
        <option value="all">All Genres</option>
        {genres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </div>
  );
}

export default BookListFilters;