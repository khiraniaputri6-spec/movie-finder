
function MovieCard({ movie }) {
    return (
      <div className="movie-card">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://placehold.co/300x450?text=No+Poster"
          }
          alt={movie.Title}
        />
  
        <div className="movie-info">
          <h3>{movie.Title}</h3>
          <p>Tahun: {movie.Year}</p>
        </div>
      </div>
    );
  }
  
  export default MovieCard;
  