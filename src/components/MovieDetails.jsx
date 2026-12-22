import { useEffect, useState } from 'react'
import { fetchOmdb } from '../api'
import Poster from './Poster'

export default function MovieDetails({ id, onClose }) {
  const [movie, setMovie] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchOmdb({ i: id, plot: 'full' }, controller.signal)
      .then(setMovie)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message)
      })
    return () => controller.abort()
  }, [id])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay" onClick={onClose}>
      <div className="details" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} autoFocus>Close</button>
        {error && <p className="error">{error}</p>}
        {!movie && !error && <p>Loading details…</p>}
        {movie && (
          <div className="details-body">
            <Poster src={movie.Poster} title={movie.Title} />
            <div>
              <h2>{movie.Title}</h2>
              <p><b>Release year:</b> {movie.Year}</p>
              <p><b>IMDb rating:</b> {movie.imdbRating === 'N/A' ? 'Not rated' : `${movie.imdbRating} / 10`}</p>
              <p><b>Plot:</b> {movie.Plot === 'N/A' ? 'No summary available' : movie.Plot}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
