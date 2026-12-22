import { useState } from 'react'

export default function Poster({ src, title }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src || src === 'N/A') {
    return <div className="poster placeholder">No poster</div>
  }
  return <img className="poster" src={src} alt={`${title} poster`} onError={() => setFailed(true)} />
}
