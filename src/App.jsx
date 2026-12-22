import { useEffect, useState } from 'react'
import { fetchOmdb } from './api'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import MovieDetails from './components/MovieDetails'

export default function App() {
  const [search, setSearch] = useState({ title: '' })
  const [movies, setMovies] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!search.title) return
    const controller = new AbortController()
    setLoading(true)
    setError('')
    setMovies([])

    fetchOmdb({ s: search.title }, controller.signal)
      .then((data) => {
        setMovies(data.Search)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setLoading(false)
      })

    return () => controller.abort()
  }, [search])

  function handleSearch(title) {
    setSelectedId(null)
    setSearch({ title })
  }

  return (
    <main>
      <h1>Movie Search</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <p className="status">Searching…</p>}
      {error && <p className="status error">{error}</p>}
      <MovieList movies={movies} onSelect={setSelectedId} />
      {selectedId && (
        <MovieDetails key={selectedId} id={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </main>
  )
}
