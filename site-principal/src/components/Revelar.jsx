import { useEffect, useRef, useState } from 'react'
import styles from './Revelar.module.css'

// Fade suave quando a seção entra na tela. Uma vez só.
// Quem pede menos movimento vê tudo direto, sem espera nem deslocamento.
export default function Revelar({ children, atraso = 0 }) {
  const [visivel, setVisivel] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return undefined
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (menosMovimento || typeof IntersectionObserver === 'undefined') {
      setVisivel(true)
      return undefined
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((entrada) => entrada.isIntersecting)) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    observador.observe(elemento)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      inert={!visivel}
      onFocus={() => setVisivel(true)}
      className={visivel ? styles.visivel : styles.oculto}
      style={atraso ? { transitionDelay: `${atraso}ms` } : undefined}
    >
      {children}
    </div>
  )
}
