
# Capítulo 1 — `useState` + `useEffect`: sincronización y timing

**Objetivo**: dominar efectos y estado con foco en dependencias, limpieza, closures y condiciones de carrera.

## 1) Mental model
- Render = cálculo puro del UI a partir de props + state.
- Efectos = sincronización con el **mundo externo** (DOM, red, timers, subscripciones).
- El efecto corre **después** del commit. La limpieza corre **antes** del próximo efecto y al unmount.

## 2) Dependencias correctas
- Lista de dependencias = **inputs** que, si cambian, deben disparar el efecto.
- Evitar `[]` por defecto. Preguntate: ¿de qué depende la sincronización?

## 3) Problemas típicos
- *Stale closures*: el efecto captura valores viejos.
- *Race conditions*: respuestas de red llegan fuera de orden.
- *Memory leaks*: efectos que no limpian recursos.

## 4) Herramientas prácticas
- `AbortController` para cancelar IO.
- Limpiezas idempotentes.
- Debounce para reducir frecuencia de sincronización.
- `useRef` para valores mutables que no disparan render.

## 5) Demo guiada
1. Baseline con bugs (carreras, stale state).
2. Optimización con `AbortController` + `useDebouncedValue` + chequear `signal.aborted`.

## 6) Gotchas
- StrictMode ejecuta efectos dos veces en desarrollo para detectar problemas de idempotencia.
- No hagas *setState* en cada efecto sin condición → loops.
- Cuidado con crear objetos/funciones inline como dependencias.

## 7) Ejercicio (mini-kata)
- Agregar paginación al demo optimizado, manteniendo cancelación y sin flicker.
- Preguntas de guía:
  - ¿Dónde vive el estado de página?
  - ¿Qué dispara el efecto de fetch?
  - ¿Cómo evito refetch al cambiar sólo el layout?
