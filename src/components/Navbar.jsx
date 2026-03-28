import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X } from '@phosphor-icons/react'
import { business } from '../data/content'

const links = [
  { label: 'Início', href: '#hero' },
  { label: 'Procedimentos', href: '#procedimentos' },
  { label: 'Estética', href: '#estetica' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: '0 clamp(1rem, 4vw, 3rem)',
          height: '80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(250,249,247,0.92)' : 'rgba(250,249,247,0.7)',
          backdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid #e8e5e0' : '1px solid transparent',
          transition: 'background 0.4s, border-color 0.4s',
        }}
      >
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'linear-gradient(135deg, #c9a87c, #8b6f5c)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontFamily: 'var(--heading)', fontSize: '18px', fontWeight: 600,
          }}>P</div>
          <div>
            <div style={{ fontFamily: 'var(--heading)', fontSize: '20px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.1 }}>
              Clínica Pillar
            </div>
            <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-light)' }}>
              Cirurgia Plástica
            </div>
          </div>
        </a>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ display: 'flex', gap: '1.5rem' }} className="nav-links-desktop">
            {links.map(l => (
              <a key={l.href} href={l.href} style={{
                fontSize: '13px', letterSpacing: '0.5px', textTransform: 'uppercase',
                color: 'var(--text-light)', transition: 'color 0.3s',
                fontWeight: 500,
              }}
              onMouseOver={e => e.target.style.color = 'var(--primary)'}
              onMouseOut={e => e.target.style.color = 'var(--text-light)'}
              >{l.label}</a>
            ))}
          </div>
          <a
            href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta-desktop"
            style={{
              background: 'var(--primary)',
              color: '#fff',
              padding: '10px 24px',
              borderRadius: '100px',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              transition: 'transform 0.3s, box-shadow 0.3s',
            }}
            onMouseOver={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 24px rgba(139,111,92,0.3)' }}
            onMouseOut={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none' }}
          >
            Agendar Avaliação
          </a>
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            style={{ display: 'none', color: 'var(--text)' }}
          >
            {menuOpen ? <X size={28} /> : <List size={28} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed', top: 80, left: 0, right: 0, bottom: 0,
              background: 'rgba(250,249,247,0.98)', zIndex: 999,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: '2rem',
            }}
          >
            {links.map(l => (
              <a key={l.href} href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'var(--heading)', fontSize: '28px', color: 'var(--text)',
                  fontWeight: 500,
                }}
              >{l.label}</a>
            ))}
            <a
              href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMsg)}`}
              target="_blank" rel="noopener noreferrer"
              style={{
                background: 'var(--primary)', color: '#fff', padding: '14px 32px',
                borderRadius: '100px', fontSize: '14px', fontWeight: 600,
                letterSpacing: '1px', textTransform: 'uppercase', marginTop: '1rem',
              }}
            >Agendar Avaliação</a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .nav-links-desktop { display: none !important; }
          .nav-cta-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </>
  )
}
