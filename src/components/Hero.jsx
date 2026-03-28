import { motion } from 'framer-motion'
import { Star, WhatsappLogo } from '@phosphor-icons/react'
import { business } from '../data/content'

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(160deg, #faf9f7 0%, #f0ebe4 40%, #e8d5b7 100%)',
      paddingTop: '80px',
    }}>
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: '10%', right: '-5%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,124,0.15) 0%, transparent 70%)',
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '-10%',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,111,92,0.08) 0%, transparent 70%)',
      }} />

      {/* Thin decorative lines */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute', left: '8%', top: '15%', bottom: '15%',
          width: '1px', background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)',
          transformOrigin: 'top',
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute', right: '8%', top: '20%', bottom: '10%',
          width: '1px', background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)',
          transformOrigin: 'bottom',
        }}
      />

      <div style={{
        maxWidth: '900px', margin: '0 auto', padding: '2rem clamp(1.5rem, 5vw, 3rem)',
        textAlign: 'center', position: 'relative', zIndex: 1,
      }}>
        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.8)', padding: '8px 20px',
            borderRadius: '100px', marginBottom: '2rem',
            border: '1px solid var(--border)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div style={{ display: 'flex', gap: '2px' }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} weight="fill" style={{ color: 'var(--gold)' }} />
            ))}
          </div>
          <span style={{ fontSize: '13px', color: 'var(--text-light)', fontWeight: 500 }}>
            {business.rating} — {business.reviews} avaliações no Google
          </span>
        </motion.div>

        {/* Overline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{
            fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: '1.5rem', fontWeight: 600,
          }}
        >
          Cirurgia Plástica & Estética
        </motion.p>

        {/* Headline with letter-by-letter reveal */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          style={{
            fontFamily: 'var(--heading)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 400, lineHeight: 1.1, color: 'var(--text)',
            marginBottom: '1.5rem',
          }}
        >
          {'A beleza que revela a sua'.split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'inline-block', marginRight: '0.3em' }}
            >
              {word}
            </motion.span>
          ))}
          <br />
          <motion.em
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontStyle: 'italic', color: 'var(--primary)',
              background: 'linear-gradient(90deg, var(--primary), var(--accent))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}
          >
            melhor versão
          </motion.em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: 'var(--text-light)',
            maxWidth: '560px', margin: '0 auto 2.5rem', lineHeight: 1.7,
          }}
        >
          Procedimentos faciais, corporais e estéticos realizados com excelência técnica e cuidado humanizado no coração de Florianópolis.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMsg)}`}
            target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'var(--primary)', color: '#fff',
              padding: '16px 36px', borderRadius: '100px',
              fontSize: '14px', fontWeight: 600, letterSpacing: '0.5px',
              textTransform: 'uppercase',
              transition: 'transform 0.3s, box-shadow 0.3s',
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(139,111,92,0.35)' }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            <WhatsappLogo size={20} weight="fill" />
            Agendar Avaliação
          </a>
          <a
            href="#procedimentos"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              border: '1.5px solid var(--border)', color: 'var(--text)',
              padding: '16px 36px', borderRadius: '100px',
              fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px',
              textTransform: 'uppercase',
              transition: 'border-color 0.3s, background 0.3s',
            }}
            onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.background = 'rgba(201,168,124,0.08)' }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'transparent' }}
          >
            Ver Procedimentos
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '8px',
        }}
      >
        <span style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          style={{
            width: '1px', height: '40px',
            background: 'linear-gradient(to bottom, var(--accent), transparent)',
          }}
        />
      </motion.div>
    </section>
  )
}
