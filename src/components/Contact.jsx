import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { WhatsappLogo, Phone, MapPin, Clock, InstagramLogo } from '@phosphor-icons/react'
import { business } from '../data/content'

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="contato" style={{
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 3rem)',
      maxWidth: 'var(--max-w)', margin: '0 auto',
    }}>
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}
        >
          <p style={{
            fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600,
          }}>
            Contato
          </p>
          <h2 style={{
            fontFamily: 'var(--heading)', fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 400, color: 'var(--text)', marginBottom: '1rem',
          }}>
            Agende sua consulta
          </h2>
          <p style={{
            fontSize: '1rem', color: 'var(--text-light)', maxWidth: '500px',
            margin: '0 auto', lineHeight: 1.7,
          }}>
            Entre em contato pelo WhatsApp ou telefone e agende sua avaliação com nossa equipe especializada.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {/* WhatsApp card - main CTA */}
          <motion.a
            href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMsg)}`}
            target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{
              background: 'linear-gradient(135deg, #25d366, #128c7e)',
              borderRadius: '20px', padding: '2rem',
              color: '#fff', display: 'flex', flexDirection: 'column',
              gap: '1rem', transition: 'transform 0.3s, box-shadow 0.3s',
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(37,211,102,0.3)' }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            <WhatsappLogo size={40} weight="fill" />
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                WhatsApp
              </h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.9, lineHeight: 1.6 }}>
                Atendimento rápido e personalizado. Clique para conversar com nossa equipe.
              </p>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '0.75rem' }}>
                {business.phone}
              </p>
            </div>
          </motion.a>

          {/* Phone card */}
          <motion.a
            href={`tel:${business.phone.replace(/\D/g, '')}`}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            style={{
              background: 'var(--surface)', borderRadius: '20px',
              padding: '2rem', border: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', gap: '1rem',
              transition: 'transform 0.3s, border-color 0.3s',
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <Phone size={36} weight="duotone" style={{ color: 'var(--primary)' }} />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                Telefone
              </h3>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
                {business.phone}
              </p>
            </div>
          </motion.a>

          {/* Location card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            style={{
              background: 'var(--surface)', borderRadius: '20px',
              padding: '2rem', border: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', gap: '1rem',
            }}
          >
            <MapPin size={36} weight="duotone" style={{ color: 'var(--primary)' }} />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                Localização
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.6 }}>
                {business.address}
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                CEP: {business.cep}
              </p>
            </div>
          </motion.div>

          {/* Hours card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            style={{
              background: 'var(--surface)', borderRadius: '20px',
              padding: '2rem', border: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', gap: '1rem',
            }}
          >
            <Clock size={36} weight="duotone" style={{ color: 'var(--primary)' }} />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                Horário
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.6 }}>
                {business.hours}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
