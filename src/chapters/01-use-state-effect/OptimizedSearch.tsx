
import { useEffect, useRef, useState } from 'react'
import { fakeSearchApi, type SearchResult } from './fakeApi'
import { useDebouncedValue } from './useDebouncedValue'

export function OptimizedSearch() {
  const [query, setQuery] = useState('a')
  const debouncedQuery = useDebouncedValue(query, 300)

  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Ref para identificar la solicitud en curso y evitar respuestas fuera de orden
  const requestId = useRef(0)

  useEffect(() => {
    const id = ++requestId.current
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fakeSearchApi(debouncedQuery, { signal: controller.signal })
      .then(data => {
        if (controller.signal.aborted) return
        // Sólo aplicamos el resultado si sigue siendo la última request
        if (id === requestId.current) {
          setResults(data)
        }
      })
      .catch(e => {
        if (e?.name !== 'AbortError') setError(String(e))
      })
      .finally(() => {
        if (!controller.signal.aborted && id === requestId.current) {
          setLoading(false)
        }
      })

    // Limpieza: cancelar la request anterior antes de iniciar la nueva
    return () => {
      controller.abort()
    }
  }, [debouncedQuery])

  return (
    <section>
      <h3>Optimizado (debounce + cancelación + orden)</h3>
      <p>Las respuestas viejas no pisan a las nuevas. Menos flicker.</p>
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
