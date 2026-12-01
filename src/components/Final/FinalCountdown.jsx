import { Box, Flex, Grid, Text, VisuallyHidden } from '@chakra-ui/react'

import { matchPhase, pad2 } from '../../hooks/useCountdown'
import { pulseSx } from './pulse'

const LINE = 'rgba(245,240,232,0.12)'
const RED = '#d93a2f'

function Unit({ value, label, first }) {
  return (
    <Box textAlign="center" borderLeft={first ? 'none' : `1px solid ${LINE}`}>
      <Text fontFamily="heading" fontSize={{ base: '42px', md: '50px' }} lineHeight={0.9} sx={{ fontVariantNumeric: 'tabular-nums' }}>
        {value}
      </Text>
      <Text fontFamily="condensed" fontSize="11px" fontWeight={600} letterSpacing="0.18em" textTransform="uppercase" color="brand.gray">
        {label}
      </Text>
    </Box>
  )
}

// Sello rojo inclinado "En juego", encima del reloj en cero
function LiveSeal() {
  return (
    <Flex
      aria-hidden="true"
      position="absolute"
      left="50%"
      top="54%"
      transform="translate(-50%, -50%) rotate(-7deg)"
      align="center"
      gap="10px"
      bg={RED}
      color="white"
      fontFamily="condensed"
      fontSize={{ base: '20px', md: '24px' }}
      fontWeight={700}
      letterSpacing="0.24em"
      textTransform="uppercase"
      whiteSpace="nowrap"
      px="18px"
      py="10px"
      pl="16px"
      borderRadius="4px"
      boxShadow="0 14px 34px -10px rgba(217,58,47,.7)"
    >
      <Box boxSize="10px" borderRadius="full" bg="white" sx={pulseSx} />
      En juego
    </Flex>
  )
}

// Tarjeta de vidrio con la cuenta regresiva. Recibe el estado de useCountdown (lo usa también la entrada de la final).
// upcoming: cuenta · live: "Reloj en cero" (cuenta apagada + sello EN JUEGO + etapa aprox.) · past: "La final ya se jugó".
export default function FinalCountdown({ countdown: c }) {
  const live = c.status === 'live'
  const past = c.status === 'past'
  const zero = live || past
  const phase = live ? matchPhase(c.elapsedMin) : null

  return (
    <Box
      position="relative"
      w={{ base: '100%', xl: '360px' }}
      flexShrink={0}
      border={`1px solid ${LINE}`}
      borderRadius="6px"
      bg="rgba(8,12,18,0.7)"
      backdropFilter="blur(14px)"
      p={{ base: 4, md: '20px 22px' }}
    >
      <Text fontFamily="condensed" fontSize="12px" fontWeight={600} letterSpacing="0.2em" textTransform="uppercase" color="brand.gray">
        {past ? 'La final ya se jugó' : live ? 'La cuenta llegó a cero' : 'Faltan'}
      </Text>
      {live && <VisuallyHidden>La final se está jugando ahora</VisuallyHidden>}

      <Grid templateColumns="repeat(4, 1fr)" mt="14px" role={zero ? undefined : 'timer'} aria-live="off" aria-hidden={zero || undefined} opacity={zero ? 0.28 : 1}>
        <Unit first value={c.days} label={c.days === 1 ? 'Día' : 'Días'} />
        <Unit value={pad2(c.hours)} label="Horas" />
        <Unit value={pad2(c.minutes)} label="Min" />
        <Unit value={pad2(c.seconds)} label="Seg" />
      </Grid>

      {live && (
        <>
          <LiveSeal />
          {/* Etapa aproximada: sale de la hora de inicio, no conoce descuento ni alargue */}
          <Text
            aria-hidden="true"
            mt="14px"
            pt="12px"
            borderTop={`1px solid ${LINE}`}
            textAlign="center"
            fontFamily="condensed"
            fontSize="13px"
            fontWeight={600}
            letterSpacing="0.16em"
            textTransform="uppercase"
            color="brand.gray"
          >
            <Box as="b" color="brand.bone" fontWeight={600}>{phase.label}</Box>
            {phase.minute && ` · min. ${phase.minute} aprox.`}
          </Text>
        </>
      )}
    </Box>
  )
}
