
import { useState } from 'react'
import { BaselineSearch } from './chapters/01-use-state-effect/BaselineSearch'
import { OptimizedSearch } from './chapters/01-use-state-effect/OptimizedSearch'

type View = 'home' | 'baseline' | 'optimized'

export function App() {
  const [view, setView] = useState<View>('home')

  return (
    <div style={{fontFamily:'system-ui, sans-serif', padding: 16, lineHeight: 1.4}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1 style={{margin:0}}>React Deep Dives</h1>
        <nav style={{display:'flex', gap:8}}>
          <button onClick={()=>setView('home')}>Inicio</button>
          <button onClick={()=>setView('baseline')}>Cap 1: Baseline</button>
          <button onClick={()=>setView('optimized')}>Cap 1: Optimizado</button>
        </nav>
      </header>
      <hr/>
      {view === 'home' && (
        <section>
          <h2>Capítulo 1 — useState + useEffect</h2>
          <p>Dos demos para discutir dependencias, cancelación y condiciones de carrera.</p>
          <ul>
            <li><strong>Baseline</strong>: implementa una búsqueda con problemas de <em>stale closures</em> y carreras.</li>
            <li><strong>Optimizado</strong>: usa debounce + <code>AbortController</code> y limpieza idempotente.</li>
          </ul>
          <p>Ver apuntes en <code>chapters/01-use-state-effect/lesson.md</code>.</p>
        </section>
      )}
      {view === 'baseline' && <BaselineSearch/>}
      {view === 'optimized' && <OptimizedSearch/>}
    </div>
  )
}
