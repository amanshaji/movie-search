import Poster from './Poster'

export default function MovieList({ movies, onSelect }) {
  return (
    <div className="grid">
      {movies.map((movie) => (
        <button className="card" key={movie.imdbID} onClick={() => onSelect(movie.imdbID)}>
          <Poster src={movie.Poster} title={movie.Title} />
          <strong>{movie.Title}</strong>
          <span>{movie.Year}</span>
        </button>
      ))}
    </div>
  )
}
