import { Box, Flex, Text } from '@chakra-ui/react'

import Crest from './Crest'
import { pulseSx } from './pulse'

// Entradas de cancha del "Camino a la final".
// Desktop/tablet: entrada vertical, con el talón abajo. Mobile (base): horizontal, con el talón a la derecha.
// Las muescas del corte se recortan con una máscara (Chakra no tiene prop para mask, por eso va en sx).

const ACC = 'brand.brown'
const ACC2 = 'brand.amber'
const LINE = 'rgba(245,240,232,0.12)'

// Máscara con dos muescas de 9px: vertical (en `cut` desde arriba) u horizontal (a `cut` del borde derecho)
const notchV = (cut) =>
  `radial-gradient(circle 9px at 0 calc(100% - ${cut}),#0000 98%,#000) left/51% 100% no-repeat,` +
  `radial-gradient(circle 9px at 100% calc(100% - ${cut}),#0000 98%,#000) right/51% 100% no-repeat`
const notchH = (cut) =>
  `radial-gradient(circle 9px at calc(100% - ${cut}) 0,#0000 98%,#000) top/100% 51% no-repeat,` +
  `radial-gradient(circle 9px at calc(100% - ${cut}) 100%,#0000 98%,#000) bottom/100% 51% no-repeat`

const label = {
  fontFamily: 'condensed',
  fontSize: '11px',
  fontWeight: 700,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
}

// Contenedor común: cuerpo + talón, con hover solo en dispositivos con puntero fino
function TicketShell({ cutV, cutH, light = false, children, ...rest }) {
  return (
    <Flex
      as="article"
      className="tk"
      position="relative"
      direction={{ base: 'row', md: 'column' }}
      borderRadius="8px"
      bg={light ? 'brand.bone' : '#121822'}
      color={light ? '#14110d' : 'brand.bone'}
      border="1px solid"
      borderColor={light ? 'transparent' : LINE}
      transition="transform .35s cubic-bezier(0.23,1,0.32,1)"
      sx={{
        WebkitMask: { base: notchH(cutH), md: notchV(cutV) },
        mask: { base: notchH(cutH), md: notchV(cutV) },
        '@media (hover: hover) and (pointer: fine)': { '&:hover': { transform: 'translateY(-6px)' } },
      }}
      {...rest}
    >
      {children}
    </Flex>
  )
}

function Stub({ w, h, light, children }) {
  return (
    <Flex
      direction="column"
      justify={{ base: 'flex-start', md: 'center' }}
      gap="3px"
      flexShrink={0}
      w={{ base: w, md: 'auto' }}
      h={{ base: 'auto', md: h }}
      p={{ base: '10px 12px', md: '12px 16px' }}
      borderTop={{ base: 'none', md: '1px dashed' }}
      borderLeft={{ base: '1px dashed', md: 'none' }}
      borderColor={light ? 'rgba(20,17,13,.2)' : 'rgba(245,240,232,.2)'}
    >
      {children}
    </Flex>
  )
}

export function RoundTicket({ match, club, ownCrest }) {
  const m = match
  return (
    <TicketShell
      cutV="74px"
      cutH="96px"
      aria-label={`${m.roundLong}: ${club} ${m.gf}, ${m.rival} ${m.ga}${m.pen ? `, penales ${m.pen}` : ''}`}
    >
      <Box
        flex={1}
        p={{ base: '14px', md: '16px 16px 14px' }}
        display={{ base: 'grid', md: 'block' }}
        gridTemplateColumns="auto 1fr"
        columnGap="12px"
        alignItems="center"
      >
        <Text {...label} color="brand.gray" gridColumn="1 / -1">{m.date}</Text>
        <Text display={{ base: 'none', md: 'block' }} fontFamily="heading" fontSize="30px" lineHeight={1} mt="4px" textTransform="uppercase">
          {m.round}
        </Text>
        <Flex align="center" gap="8px" mt={{ base: '6px', md: '18px' }} gridRow={{ base: '2 / 4', md: 'auto' }}>
          <Crest src={ownCrest} code="PLA" display={{ base: 'none', md: 'block' }} />
          <Text as="i" display={{ base: 'none', md: 'inline' }} fontStyle="normal" fontFamily="condensed" fontSize="11px" fontWeight={600} color="brand.gray">vs</Text>
          <Crest src={m.crest} code={m.code} size={{ base: '38px', md: '34px' }} />
        </Flex>
        <Text fontFamily="condensed" fontSize="14px" fontWeight={700} letterSpacing="0.06em" textTransform="uppercase" lineHeight={1.15} mt={{ base: '6px', md: '10px' }} minH={{ base: 0, md: '32px' }}>
          {m.rival}
        </Text>
        <Flex
          direction={{ base: 'row', md: 'column' }}
          align={{ base: 'baseline', md: 'flex-start' }}
          gap={{ base: '8px', md: 0 }}
          mt={{ base: 0, md: '12px' }}
          fontFamily="heading"
          fontSize={{ base: '32px', md: '54px' }}
          lineHeight={0.9}
          color={ACC2}
          sx={{ fontVariantNumeric: 'tabular-nums' }}
        >
          <Text as="span">{m.gf}-{m.ga}</Text>
          <Text as="span" fontSize={{ base: '13px', md: '16px' }} letterSpacing="0.08em" color={ACC} mt={{ base: 0, md: '2px' }} minH={{ base: 0, md: '16px' }}>
            {m.pen ? `pen. ${m.pen}` : ''}
          </Text>
        </Flex>
      </Box>

      <Stub w="96px" h="74px">
        <Text {...label} color="brand.gray" lineHeight={1.3}>{m.roundLong}</Text>
        <Text display={{ base: 'none', md: 'block' }} fontFamily="condensed" fontSize="12px" fontWeight={600} letterSpacing="0.08em" textTransform="uppercase" color="brand.gray" lineHeight={1.25}>
          {m.player || m.venue}
        </Text>
      </Stub>

      {/* Sello: en desktop cruza el cuerpo; en mobile queda en el talón */}
      <Text
        as="span"
        aria-hidden="true"
        position="absolute"
        right={{ base: '14px', md: '10px' }}
        top={{ base: 'auto', md: '46%' }}
        bottom={{ base: '12px', md: 'auto' }}
        transform="rotate(-14deg)"
        border="2px solid"
        borderColor={ACC}
        color={ACC}
        borderRadius="4px"
        px={{ base: '6px', md: '8px' }}
        py={{ base: '2px', md: '3px' }}
        fontFamily="condensed"
        fontSize={{ base: '10px', md: '12px' }}
        fontWeight={700}
        letterSpacing="0.2em"
        opacity={0.85}
      >
        SUPERADA
      </Text>
    </TicketShell>
  )
}

export function FinalTicket({ final, club, ownCrest, competition, live = false }) {
  return (
    <TicketShell
      light
      cutV="92px"
      cutH="110px"
      aria-label={live ? `Final: ${club} contra ${final.rival.name}, se está jugando ahora` : `Final: ${club} contra ${final.rival.name}, ${final.date} a las ${final.time}`}
      _before={{
        content: '""',
        position: 'absolute',
        inset: '0 0 auto',
        h: '6px',
        bgGradient: live ? 'none' : 'linear(to-r, brand.brown, brand.amber)',
        bg: live ? '#d93a2f' : undefined,
        borderTopRadius: '8px',
      }}
    >
      <Box flex={1} p={{ base: '14px', md: '16px 16px 14px' }}>
        {live ? (
          <Text {...label} color="#c8352b" display="flex" alignItems="center">
            <Box as="span" aria-hidden="true" boxSize="8px" borderRadius="full" bg="#ff5a4f" mr="8px" sx={pulseSx} />
            En juego ahora
          </Text>
        ) : (
          <Text {...label} color="#6b6256">{final.dateShort} · {final.time} h</Text>
        )}
        <Text fontFamily="heading" fontSize={{ base: '40px', md: '46px' }} lineHeight={1} mt="4px" textTransform="uppercase">Final</Text>
        <Flex align="center" gap="8px" mt={{ base: '6px', md: '18px' }}>
          <Crest src={ownCrest} code="PLA" display={{ base: 'none', md: 'block' }} />
          <Text as="i" display={{ base: 'none', md: 'inline' }} fontStyle="normal" fontFamily="condensed" fontSize="11px" fontWeight={600} color="#6b6256">vs</Text>
          <Crest src={final.rival.crest} code={final.rival.code} size={{ base: '38px', md: '34px' }} />
          <Text display={{ base: 'block', md: 'none' }} fontFamily="condensed" fontSize="14px" fontWeight={700} letterSpacing="0.06em" textTransform="uppercase">
            {final.rival.name}
          </Text>
        </Flex>
        <Text display={{ base: 'none', md: 'block' }} fontFamily="condensed" fontSize="14px" fontWeight={700} letterSpacing="0.06em" textTransform="uppercase" mt="10px" minH="32px">
          {final.rival.name}
        </Text>
        <Text display={{ base: 'none', md: 'block' }} fontFamily="heading" fontSize="40px" lineHeight={0.9} color={ACC} mt="12px">
          {competition}
        </Text>
      </Box>

      <Stub w="110px" h="92px" light>
        <Text fontFamily="heading" fontSize={{ base: '20px', md: '26px' }} lineHeight={1} textTransform="uppercase">Entrada a la historia</Text>
        <Text fontFamily="condensed" fontSize={{ base: '10px', md: '12px' }} fontWeight={600} letterSpacing="0.08em" textTransform="uppercase" color="#4a3a2c" lineHeight={1.25}>
          {final.venue}
        </Text>
      </Stub>
    </TicketShell>
  )
}
