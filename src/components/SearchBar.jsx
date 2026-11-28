function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="input search-input"
      placeholder="Search hotels by title..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;