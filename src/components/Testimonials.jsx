import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quotes, CaretLeft, CaretRight, WhatsappLogo } from '@phosphor-icons/react'
import { testimonials, business } from '../data/content'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="depoimentos" style={{
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 3rem)',
      background: 'linear-gradient(180deg, var(--bg) 0%, #f5f0ea 100%)',
    }}>
      <div ref={ref} style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{
            fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600,
          }}
        >
          Depoimentos
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          style={{
            fontFamily: 'var(--heading)', fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 400, color: 'var(--text)', marginBottom: '3rem',
          }}
        >
          O que nossas pacientes dizem
        </motion.h2>

        {/* Testimonial card */}
        <div style={{ position: 'relative', minHeight: '280px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'var(--surface)',
                borderRadius: '24px',
                padding: 'clamp(2rem, 4vw, 3rem)',
                border: '1px solid var(--border)',
                position: 'relative',
              }}
            >
              <Quotes size={40} weight="fill" style={{
                color: 'var(--accent-light)',
                marginBottom: '1.5rem',
              }} />

              <p style={{
                fontFamily: 'var(--heading)', fontSize: 'clamp(1.15rem, 2.5vw, 1.4rem)',
                fontWeight: 400, lineHeight: 1.7, color: 'var(--text)',
                fontStyle: 'italic', marginBottom: '1.5rem',
              }}>
                "{testimonials[current].text}"
              </p>

              <div style={{ display: 'flex', gap: '3px', justifyContent: 'center', marginBottom: '1rem' }}>
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={16} weight="fill" style={{ color: 'var(--gold)' }} />
                ))}
              </div>

              <p style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.95rem' }}>
                {testimonials[current].name}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {testimonials[current].procedure}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <div style={{
            display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem',
          }}>
            <button onClick={prev} style={{
              width: '44px', height: '44px', borderRadius: '50%',
              border: '1px solid var(--border)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-light)', transition: 'all 0.3s',
              background: 'var(--surface)',
            }}
            onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--primary)' }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-light)' }}
            >
              <CaretLeft size={18} weight="bold" />
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: current === i ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '100px',
                    background: current === i ? 'var(--primary)' : 'var(--border)',
                    transition: 'all 0.3s',
                  }}
                />
              ))}
            </div>

            <button onClick={next} style={{
              width: '44px', height: '44px', borderRadius: '50%',
              border: '1px solid var(--border)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-light)', transition: 'all 0.3s',
              background: 'var(--surface)',
            }}
            onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--primary)' }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-light)' }}
            >
              <CaretRight size={18} weight="bold" />
            </button>
          </div>
        </div>

        {/* CTA after testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          style={{ marginTop: '2.5rem' }}
        >
          <a
            href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent('Olá! Vi os depoimentos no site e gostaria de agendar minha avaliação.')}`}
            target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'var(--primary)', color: '#fff',
              padding: '14px 32px', borderRadius: '100px',
              fontSize: '13px', fontWeight: 600, letterSpacing: '0.5px',
              textTransform: 'uppercase',
              transition: 'transform 0.3s, box-shadow 0.3s',
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(139,111,92,0.3)' }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            <WhatsappLogo size={18} weight="fill" />
            Quero o mesmo resultado
          </a>
        </motion.div>
      </div>
    </section>
  )
}
