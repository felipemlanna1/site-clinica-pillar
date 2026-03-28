import { motion } from 'framer-motion'
import { WhatsappLogo } from '@phosphor-icons/react'
import { business } from '../data/content'

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(business.whatsappMsg)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200, damping: 15 }}
      aria-label="Fale pelo WhatsApp"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 900,
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #25d366, #128c7e)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
        transition: 'transform 0.3s, box-shadow 0.3s',
      }}
      onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(37,211,102,0.5)' }}
      onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)' }}
    >
      <WhatsappLogo size={32} weight="fill" />
      {/* Pulse ring */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          border: '2px solid #25d366',
        }}
      />
    </motion.a>
  )
}
