
import { useEffect, useState } from 'react'
import { fakeSearchApi, type SearchResult } from './fakeApi'

export function BaselineSearch() {
  const [query, setQuery] = useState('a')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // PROBLEMA: no cancelamos la petición anterior y no comprobamos el orden de llegada.
    // Si tipeás rápido, pueden llegar respuestas viejas sobre nuevas (race condition).
    setLoading(true)
    setError(null)
    fakeSearchApi(query)
      .then(data => setResults(data))
      .catch(e => {
        if (e?.name !== 'AbortError') setError(String(e))
      })
      .finally(() => setLoading(false))
  }, [query])

  return (
    <section>
      <h3>Baseline (con problemas adrede)</h3>
      <p>Tipeá rápido para forzar carreras y ver flicker en el loading.</p>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Buscar…"
        style={{padding:8, minWidth:260}}
      />
      {loading && <p>Loading…</p>}
      {error && <p style={{color:'crimson'}}>Error: {error}</p>}
      <ul>
        {results.map(r => <li key={r.id}>{r.title}</li>)}
      </ul>
    </section>
  )
}
