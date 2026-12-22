import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim()) onSearch(text.trim())
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a movie title"
        aria-label="Movie title"
      />
      <button type="submit">Search</button>
    </form>
  )
}
