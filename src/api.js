const BASE_URL = 'https://www.omdbapi.com/?apikey=f28eabc0'

export async function fetchOmdb(params, signal) {
  const res = await fetch(`${BASE_URL}&${new URLSearchParams(params)}`, { signal })
  if (!res.ok) throw new Error('Something went wrong. Please try again.')
  const data = await res.json()
  // OMDb reports failures inside the body, not through the HTTP status
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}
