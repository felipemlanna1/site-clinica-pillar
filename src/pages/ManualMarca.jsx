import { Link } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

const slides = [
  {
    title: 'Clínica Pillar',
    subtitle: 'Manual da Marca',
    content: 'Identidade visual e diretrizes de comunicação para a Clínica Pillar - Cirurgia Plástica e Estética.',
  },
  {
    title: 'Paleta de Cores',
    content: null,
    colors: [
      { hex: '#8b6f5c', name: 'Marrom Sofisticado' },
      { hex: '#c9a87c', name: 'Dourado Quente' },
      { hex: '#e8d5b7', name: 'Bege Claro' },
      { hex: '#d4a0a0', name: 'Rose' },
      { hex: '#1a1a2e', name: 'Azul Escuro' },
      { hex: '#faf9f7', name: 'Off-White' },
    ],
  },
  {
    title: 'Tipografia',
    content: 'Cormorant Garamond para títulos - elegância e sofisticação clássica. Inter para corpo de texto - legibilidade e modernidade.',
    fonts: ['Cormorant Garamond', 'Inter'],
  },
  {
    title: 'Tom de Voz',
    content: 'Profissional, acolhedor e confiante. Comunicação que transmite expertise médica sem ser distante. Linguagem acessível com termos técnicos quando necessário.',
  },
  {
    title: 'Valores da Marca',
    content: 'Excelência técnica, cuidado humanizado, resultados naturais, confiança e transparência.',
  },
  {
    title: 'Aplicação',
    content: 'A marca deve ser aplicada com generosidade de espaço, fundos claros e acentos dourados. Priorizar elegância e simplicidade em todos os materiais.',
  },
]

export default function ManualMarca() {
  return (
    <div style={{
      minHeight: '100vh', background: '#faf9f7',
      padding: 'clamp(2rem, 4vw, 4rem) clamp(1.5rem, 5vw, 3rem)',
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Link to="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          fontSize: '14px', color: 'var(--text-light)', marginBottom: '2rem',
        }}>
          <ArrowLeft size={18} /> Voltar ao site
        </Link>

        {slides.map((slide, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: '20px', padding: 'clamp(2rem, 4vw, 3rem)',
            marginBottom: '1.5rem', border: '1px solid #e8e5e0',
          }}>
            <h2 style={{
              fontFamily: 'var(--heading)', fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 400, color: '#1a1a2e', marginBottom: '0.5rem',
            }}>
              {slide.title}
            </h2>
            {slide.subtitle && (
              <p style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: '#c9a87c', marginBottom: '1rem' }}>
                {slide.subtitle}
              </p>
            )}
            {slide.content && (
              <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#6b6b80' }}>
                {slide.content}
              </p>
            )}
            {slide.colors && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>
                {slide.colors.map(c => (
                  <div key={c.hex} style={{ textAlign: 'center' }}>
                    <div style={{
                      width: '80px', height: '80px', borderRadius: '12px',
                      background: c.hex, border: '1px solid #e8e5e0',
                    }} />
                    <p style={{ fontSize: '11px', color: '#6b6b80', marginTop: '6px' }}>{c.name}</p>
                    <p style={{ fontSize: '10px', color: '#9a9aad', fontFamily: 'monospace' }}>{c.hex}</p>
                  </div>
                ))}
              </div>
            )}
            {slide.fonts && (
              <div style={{ marginTop: '1rem' }}>
                {slide.fonts.map(f => (
                  <p key={f} style={{
                    fontFamily: f === 'Cormorant Garamond' ? 'var(--heading)' : 'var(--body)',
                    fontSize: f === 'Cormorant Garamond' ? '2rem' : '1.1rem',
                    color: '#1a1a2e', marginBottom: '0.5rem',
                  }}>
                    {f} — Aa Bb Cc 123
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
