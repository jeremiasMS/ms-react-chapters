
export type SearchResult = { id: number; title: string }

// Simula una API que tarda entre 200 y 1200ms y respeta AbortSignal.
export function fakeSearchApi(query: string, { signal }: { signal?: AbortSignal } = {}): Promise<SearchResult[]> {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(200 + Math.random()*1000)
    const id = setTimeout(() => {
      if (signal?.aborted) {
        reject(new DOMException('Aborted', 'AbortError'))
        return
      }
      // respuesta determinística: items que incluyen el query
      const base = ['alpha','beta','gamma','delta','epsilon','zeta','eta','theta','iota','kappa']
      const data = base
        .filter(x => x.includes(query.toLowerCase()))
        .map((x, i) => ({ id: i+1, title: x }))
      resolve(data)
    }, delay)
    signal?.addEventListener('abort', () => {
      clearTimeout(id)
      reject(new DOMException('Aborted', 'AbortError'))
    }, { once: true })
  })
}
