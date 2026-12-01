import { Box, Flex, Grid, Text, VisuallyHidden } from '@chakra-ui/react'

import useCountdown, { pad2 } from '../../hooks/useCountdown'

const LINE = 'rgba(245,240,232,0.12)'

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

// Tarjeta de vidrio con la cuenta regresiva hasta `kickoff`.
// Estados de useCountdown: upcoming (cuenta), live (reloj en cero + "En juego") y past.
export default function FinalCountdown({ kickoff }) {
  const c = useCountdown(kickoff)
  const live = c.status === 'live'
  const past = c.status === 'past'

  return (
    <Box
      w={{ base: '100%', xl: '360px' }}
      flexShrink={0}
      border={`1px solid ${LINE}`}
      borderRadius="6px"
      bg="rgba(8,12,18,0.7)"
      backdropFilter="blur(14px)"
      p={{ base: 4, md: '20px 22px' }}
    >
      <Flex justify="space-between" fontFamily="condensed" fontSize="12px" fontWeight={600} letterSpacing="0.2em" textTransform="uppercase" color="brand.gray">
        <Text as="span">{past ? 'La final ya se jugó' : 'Faltan'}</Text>
        {live && <Text as="span" color="#ff5a4f" fontWeight={700}>● En juego</Text>}
      </Flex>
      {live && <VisuallyHidden>La final se está jugando ahora</VisuallyHidden>}
      <Grid templateColumns="repeat(4, 1fr)" mt="14px" role="timer" aria-live="off" opacity={live ? 0.35 : 1}>
        <Unit first value={c.days} label={c.days === 1 ? 'Día' : 'Días'} />
        <Unit value={pad2(c.hours)} label="Horas" />
        <Unit value={pad2(c.minutes)} label="Min" />
        <Unit value={pad2(c.seconds)} label="Seg" />
      </Grid>
    </Box>
  )
}
