import { WhatsappLogo, InstagramLogo, FacebookLogo, Phone, MapPin, EnvelopeSimple } from '@phosphor-icons/react'
import { business } from '../data/content'

export default function Footer() {
  return (
    <footer style={{
      background: '#1a1a2e',
      color: '#fff',
      padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 3rem) 2rem',
    }}>
      <div style={{
        maxWidth: 'var(--max-w)', margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2.5rem',
      }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #c9a87c, #8b6f5c)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--heading)', fontSize: '16px', fontWeight: 600,
            }}>P</div>
            <div>
              <div style={{ fontFamily: 'var(--heading)', fontSize: '18px', fontWeight: 500 }}>Clínica Pillar</div>
              <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.6 }}>Cirurgia Plástica</div>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)', maxWidth: '280px' }}>
            Referência em cirurgia plástica e estética em Florianópolis. Resultados naturais com excelência técnica.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 style={{ fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.25rem', color: 'var(--accent)' }}>
            Procedimentos
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {['Blefaroplastia', 'Prótese de Mama', 'Lipoaspiração', 'Ritidoplastia', 'Otoplastia', 'Preenchimento'].map(s => (
              <span key={s} style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.25rem', color: 'var(--accent)' }}>
            Contato
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a href={`tel:${business.phone.replace(/\D/g, '')}`}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', transition: 'color 0.3s' }}
              onMouseOver={e => e.currentTarget.style.color = '#fff'}
              onMouseOut={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              <Phone size={16} weight="bold" /> {business.phone}
            </a>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
              <MapPin size={16} weight="bold" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{business.address}</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
              {business.hours}
            </span>
          </div>
        </div>

        {/* Social + CTA */}
        <div>
          <h4 style={{ fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.25rem', color: 'var(--accent)' }}>
            Redes Sociais
          </h4>
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer"
              style={{
                width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(255,255,255,0.7)', transition: 'all 0.3s',
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = '#25d366'; e.currentTarget.style.color = '#25d366' }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
            >
              <WhatsappLogo size={20} weight="bold" />
            </a>
            <a href="https://www.facebook.com/cirurgiaplasticaclinicapillar/" target="_blank" rel="noopener noreferrer"
              style={{
                width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(255,255,255,0.7)', transition: 'all 0.3s',
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = '#1877f2'; e.currentTarget.style.color = '#1877f2' }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
            >
              <FacebookLogo size={20} weight="bold" />
            </a>
          </div>
          <a
            href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMsg)}`}
            target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--primary)', color: '#fff',
              padding: '10px 24px', borderRadius: '100px',
              fontSize: '12px', fontWeight: 600, letterSpacing: '0.5px',
              textTransform: 'uppercase',
              transition: 'opacity 0.3s',
            }}
            onMouseOver={e => e.currentTarget.style.opacity = '0.85'}
            onMouseOut={e => e.currentTarget.style.opacity = '1'}
          >
            <WhatsappLogo size={16} weight="fill" />
            Agendar Avaliação
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        marginTop: '3rem', paddingTop: '1.5rem',
        maxWidth: 'var(--max-w)', margin: '3rem auto 0',
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between',
        gap: '0.5rem',
      }}>
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
          &copy; {new Date().getFullYear()} Clínica Pillar. Todos os direitos reservados.
        </p>
        <a href="#/manual-da-marca" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', transition: 'color 0.3s' }}
          onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
          onMouseOut={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
        >
          Manual da Marca
        </a>
      </div>
    </footer>
  )
}
