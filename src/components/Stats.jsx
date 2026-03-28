import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <span ref={ref} style={{
      fontFamily: 'var(--heading)', fontSize: 'clamp(2.5rem, 5vw, 4rem)',
      fontWeight: 300, color: 'var(--primary)',
      lineHeight: 1,
    }}>
      {count.toLocaleString('pt-BR')}{suffix}
    </span>
  )
}

const stats = [
  { value: 150, suffix: '+', label: 'Avaliações no Google' },
  { value: 4, suffix: '.7', label: 'Estrelas de satisfação' },
  { value: 10, suffix: '+', label: 'Anos de experiência' },
  { value: 8, suffix: '+', label: 'Especialidades' },
]

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="resultados" ref={ref} style={{
      padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 3rem)',
      maxWidth: 'var(--max-w)', margin: '0 auto',
    }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          background: 'var(--surface)',
          borderRadius: '24px',
          padding: 'clamp(2rem, 4vw, 3rem)',
          border: '1px solid var(--border)',
        }}
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            style={{
              textAlign: 'center',
              padding: '1rem',
              borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <AnimatedCounter target={s.value} suffix={s.suffix} />
            <p style={{
              fontSize: '0.85rem', color: 'var(--text-light)',
              marginTop: '0.5rem', letterSpacing: '0.5px',
            }}>
              {s.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
