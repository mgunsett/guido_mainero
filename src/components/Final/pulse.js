import { keyframes } from '@emotion/react'

// Punto que late (estado "En juego"). Se apaga con prefers-reduced-motion.
const pulse = keyframes`0%, 100% { opacity: 1 } 50% { opacity: .25 }`
export const pulseSx = {
  animation: `${pulse} 1.4s infinite`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
}
