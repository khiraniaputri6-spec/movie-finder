
function SearchBar({ searchQuery, setSearchQuery, handleSearch }) {
    return (
      <div className="search-box">
        <input
          type="text"
          placeholder="Masukkan judul film..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
  
        <button onClick={handleSearch}>
          Cari Film
        </button>
      </div>
    );
  }
  
  export default SearchBar;
  