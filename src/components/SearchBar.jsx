function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="search-bar" style={{ maxWidth: "420px" }}>
      <input
        type="search"
        className="form-control search-input"
        placeholder="Szukaj gry po tytule..."
        value={searchText}
        onChange={e => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
