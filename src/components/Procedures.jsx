import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Eye, Sparkle, Drop, SunHorizon, Ear, Syringe, ArrowRight } from '@phosphor-icons/react'
import { procedures, business } from '../data/content'

const iconMap = { Eye, Sparkle, Drop, SunHorizon, Ear, Syringe }

function ProcedureCard({ item, index }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  const Icon = iconMap[item.icon]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'var(--surface)',
        borderRadius: '20px',
        padding: 'clamp(1.5rem, 3vw, 2.5rem)',
        border: '1px solid var(--border)',
        transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s, border-color 0.4s',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseOver={e => {
        e.currentTarget.style.transform = 'translateY(-8px)'
        e.currentTarget.style.boxShadow = '0 20px 50px rgba(139,111,92,0.12)'
        e.currentTarget.style.borderColor = 'var(--accent)'
      }}
      onMouseOut={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      {/* Decorative gradient corner */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '120px', height: '120px',
        background: 'radial-gradient(circle at top right, rgba(201,168,124,0.08), transparent 70%)',
        borderRadius: '0 20px 0 0',
      }} />

      <div style={{
        width: '56px', height: '56px', borderRadius: '16px',
        background: 'linear-gradient(135deg, rgba(201,168,124,0.15), rgba(139,111,92,0.08))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '1.25rem',
      }}>
        <Icon size={28} weight="duotone" style={{ color: 'var(--primary)' }} />
      </div>

      <h3 style={{
        fontFamily: 'var(--heading)', fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
        fontWeight: 500, marginBottom: '0.75rem', color: 'var(--text)',
      }}>
        {item.title}
      </h3>

      <p style={{
        fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--text-light)',
        marginBottom: '1.25rem',
      }}>
        {item.desc}
      </p>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        fontSize: '13px', fontWeight: 600, color: 'var(--primary)',
        textTransform: 'uppercase', letterSpacing: '0.5px',
      }}>
        Saiba mais <ArrowRight size={14} weight="bold" />
      </div>
    </motion.div>
  )
}

export default function Procedures() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="procedimentos" style={{
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 3rem)',
      maxWidth: 'var(--max-w)', margin: '0 auto',
    }}>
      <div ref={ref} style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600,
          }}
        >
          Procedimentos
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          style={{
            fontFamily: 'var(--heading)', fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 400, color: 'var(--text)', marginBottom: '1rem',
          }}
        >
          Excelência em Cirurgia Plástica
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            fontSize: '1rem', color: 'var(--text-light)', maxWidth: '600px',
            margin: '0 auto', lineHeight: 1.7,
          }}
        >
          Cada procedimento é realizado com técnica refinada e atenção aos detalhes para resultados naturais e harmoniosos.
        </motion.p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
      }}>
        {procedures.map((p, i) => (
          <ProcedureCard key={p.title} item={p} index={i} />
        ))}
      </div>

      {/* CTA after procedures */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{ textAlign: 'center', marginTop: 'clamp(2rem, 4vw, 3rem)' }}
      >
        <a
          href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMsg)}`}
          target="_blank" rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'var(--primary)', color: '#fff',
            padding: '14px 32px', borderRadius: '100px',
            fontSize: '13px', fontWeight: 600, letterSpacing: '0.5px',
            textTransform: 'uppercase',
            transition: 'transform 0.3s, box-shadow 0.3s',
          }}
          onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(139,111,92,0.3)' }}
          onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
        >
          Agende sua Avaliação
        </a>
      </motion.div>
    </section>
  )
}
