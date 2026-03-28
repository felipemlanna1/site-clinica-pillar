import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle } from '@phosphor-icons/react'
import { aestheticServices, business } from '../data/content'

export default function Aesthetic() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="estetica" style={{
      background: 'linear-gradient(180deg, #f5f0ea 0%, var(--bg) 100%)',
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 3rem)',
    }}>
      <div ref={ref} style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(2rem, 5vw, 4rem)',
          alignItems: 'center',
        }}>
          {/* Left: text content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              style={{
                fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase',
                color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600,
              }}
            >
              Estética Avançada
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              style={{
                fontFamily: 'var(--heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                fontWeight: 400, color: 'var(--text)', marginBottom: '1.25rem',
                lineHeight: 1.15,
              }}
            >
              Tratamentos que <em style={{ fontStyle: 'italic', color: 'var(--primary)' }}>transformam</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              style={{
                fontSize: '1rem', color: 'var(--text-light)', lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              Procedimentos estéticos minimamente invasivos com tecnologia de ponta para rejuvenescimento facial e corporal, realizados por especialistas com anos de experiência.
            </motion.p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {aestheticServices.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.5 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                  }}
                >
                  <CheckCircle size={20} weight="duotone" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.95rem', color: 'var(--text)' }}>{s}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: decorative visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{
              position: 'relative',
              aspectRatio: '4/5',
              borderRadius: '24px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #e8d5b7 0%, #d4a0a0 50%, #c9a87c 100%)',
            }}
          >
            {/* Abstract premium pattern */}
            <div style={{
              position: 'absolute', inset: 0,
              background: `
                radial-gradient(circle at 30% 40%, rgba(255,255,255,0.3) 0%, transparent 50%),
                radial-gradient(circle at 70% 60%, rgba(255,255,255,0.2) 0%, transparent 40%)
              `,
            }} />
            <div style={{
              position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem',
              background: 'rgba(255,255,255,0.9)', borderRadius: '16px',
              padding: '1.5rem', backdropFilter: 'blur(8px)',
            }}>
              <p style={{
                fontFamily: 'var(--heading)', fontSize: '1.25rem',
                fontWeight: 500, color: 'var(--text)', marginBottom: '0.5rem',
              }}>
                Resultados Naturais
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', lineHeight: 1.6 }}>
                Tecnologia avançada aliada ao olhar clínico para resultados que respeitam a sua individualidade.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
