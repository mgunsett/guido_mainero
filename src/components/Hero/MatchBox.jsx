import { useState } from 'react'
import { Box, Flex, Grid, Text, Image } from '@chakra-ui/react'
import { useMatches } from '../../hooks/useMatches'

// MatchBox · Tarjeta en filas (kit oscuro, opción 6 del rediseño).
// Una tarjeta de vidrio con una fila por partido: a la izquierda el rótulo y la
// fecha; a la derecha los escudos con el marcador (o VS) y las siglas debajo.
// El próximo partido lleva un filete dorado. Los datos salen de useMatches
// (panel /admin o fallback de matchData.js).

const GLASS = 'rgba(13,19,28,0.8)'
const LINE = 'rgba(245,240,232,0.12)'

// Siglas de los equipos (si no hay escudo se muestran en un círculo).
// El orden importa: los nombres más largos van antes que los que contienen.
const SIGLAS = [
  ['rosario central', 'CEN'], ['central cordoba', 'CCO'], ['independiente rivadavia', 'IRI'],
  ['atletico tucuman', 'ATU'], ['godoy cruz', 'GOD'], ['san lorenzo', 'SLO'], ['san martin', 'SMS'],
  ['newell', 'NOB'], ['boca', 'BOC'], ['river', 'RIV'], ['independiente', 'IND'], ['racing', 'RAC'],
  ['velez', 'VEL'], ['estudiantes', 'EST'], ['gimnasia', 'GIM'], ['huracan', 'HUR'], ['lanus', 'LAN'],
  ['banfield', 'BAN'], ['talleres', 'TAL'], ['belgrano', 'BEL'], ['instituto', 'INS'], ['platense', 'PLA'],
  ['argentinos', 'ARG'], ['defensa', 'DYJ'], ['tigre', 'TIG'], ['union', 'UNI'], ['colon', 'COL'],
  ['sarmiento', 'SAR'], ['riestra', 'RIE'], ['barracas', 'BAR'], ['aldosivi', 'ALD'],
]
const IGNORE = new Set(['c.a', 'ca', 'c.a.', 'club', 'atletico', 'deportivo', 'de', 'la', 'el'])

const normalize = (v = '') =>
  v.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

function sigla(name = '') {
  const n = normalize(name)
  const hit = SIGLAS.find(([k]) => n.includes(k))
  if (hit) return hit[1]
  const word = n.split(/\s+/).find((w) => !IGNORE.has(w)) || n
  return word.replace(/[^a-z]/g, '').slice(0, 3).toUpperCase()
}

function Crest({ team, size }) {
  const code = sigla(team.name)
  const [broken, setBroken] = useState(false)
  // Si el escudo no carga (URL vencida o sin conexión a Storage), se muestra la sigla.
  if (team.shield && !broken) {
    return (
      <Image
        src={team.shield}
        alt={team.name}
        boxSize={size}
        objectFit="contain"
        loading="lazy"
        onError={() => setBroken(true)}
      />
    )
  }
  return (
    <Flex
      boxSize={size}
      align="center"
      justify="center"
      borderRadius="full"
      border="1.5px solid"
      borderColor="brand.gray"
      bg="brand.dark"
      fontFamily="condensed"
      fontWeight={700}
      fontSize={{ base: '9px', lg: '11px' }}
      letterSpacing="0.04em"
      color="brand.bone"
      aria-label={team.name}
    >
      {code}
    </Flex>
  )
}

function Score({ match }) {
  const hasScore = match.homeScore !== null && match.awayScore !== null
  if (!hasScore) {
    return (
      <Text fontFamily="heading" fontSize={{ base: '26px', lg: '32px' }} lineHeight={1} color="brand.bone" pt="3px">
        VS
      </Text>
    )
  }
  const homeWin = match.homeScore > match.awayScore
  const awayWin = match.awayScore > match.homeScore
  return (
    <Text
      fontFamily="heading"
      fontSize={{ base: '32px', lg: '40px' }}
      lineHeight={1}
      color="brand.bone"
      whiteSpace="nowrap"
      pt="3px"
    >
      <Box as="span" color={homeWin ? 'brand.amber' : undefined}>{match.homeScore}</Box>
      –
      <Box as="span" color={awayWin ? 'brand.amber' : undefined}>{match.awayScore}</Box>
    </Text>
  )
}

function MatchRow({ match, first }) {
  const isNext = match.status === 'upcoming'
  const isLive = match.status === 'live'
  const hasScore = match.homeScore !== null && match.awayScore !== null
  const label = isLive ? 'En vivo' : isNext ? 'Próximo' : 'Último'
  const line1 = isNext
    ? [match.dateLabel, match.timeLabel].filter(Boolean).join(' · ')
    : [hasScore ? 'Final' : '', match.dateLabel].filter(Boolean).join(' · ')
  const line2 = isNext ? match.venue : match.competition
  const crestSize = { base: '28px', lg: '36px' }

  return (
    <Grid
      position="relative"
      templateColumns="1fr auto"
      alignItems="center"
      gap={{ base: '10px', lg: '14px' }}
      px={{ base: 4, lg: '22px' }}
      py={{ base: 3, lg: '18px' }}
      borderTop={first ? 'none' : `1px solid ${LINE}`}
      _before={
        isNext || isLive
          ? {
              content: '""',
              position: 'absolute',
              left: 0,
              top: { base: 3, lg: '18px' },
              bottom: { base: 3, lg: '18px' },
              w: '3px',
              borderRightRadius: '3px',
              bg: isLive ? 'red.400' : 'brand.amber',
            }
          : undefined
      }
    >
      <Box minW={0}>
        <Flex align="center" gap={1.5}>
          {isLive && <Box w="6px" h="6px" borderRadius="full" bg="red.400" />}
          <Text
            fontFamily="condensed"
            fontWeight={700}
            fontSize={{ base: '11px', lg: '12px' }}
            letterSpacing="0.24em"
            textTransform="uppercase"
            color={isLive ? 'red.300' : isNext ? 'brand.amber' : 'brand.gray'}
          >
            {label}
          </Text>
        </Flex>
        {line1 && (
          <Text
            mt={{ base: 1, lg: 1.5 }}
            fontFamily="condensed"
            fontWeight={600}
            fontSize={{ base: '11px', lg: '13px' }}
            letterSpacing="0.12em"
            textTransform="uppercase"
            color="brand.bone"
            lineHeight={1.35}
          >
            {line1}
          </Text>
        )}
        {line2 && (
          <Text
            display={{ base: 'none', lg: 'block' }}
            fontFamily="condensed"
            fontWeight={600}
            fontSize="13px"
            letterSpacing="0.12em"
            textTransform="uppercase"
            color="brand.gray"
            lineHeight={1.35}
          >
            {line2}
          </Text>
        )}
      </Box>

      <Grid
        templateColumns={{ base: '34px auto 34px', lg: '44px auto 44px' }}
        alignItems="center"
        justifyItems="center"
        columnGap={{ base: 2, lg: '10px' }}
        rowGap={{ base: '3px', lg: '5px' }}
      >
        <Crest team={match.home} size={crestSize} />
        <Box gridRow="1 / 3" gridColumn="2">
          <Score match={match} />
        </Box>
        <Crest team={match.away} size={crestSize} />
        {[match.home, match.away].map((t, i) => (
          <Text
            key={i}
            fontFamily="condensed"
            fontWeight={700}
            fontSize={{ base: '10px', lg: '11px' }}
            letterSpacing="0.12em"
            color="brand.gray"
          >
            {sigla(t.name)}
          </Text>
        ))}
      </Grid>
    </Grid>
  )
}

// Último arriba, próximo abajo (si hay uno en vivo, va primero).
const ORDER = { live: 0, finished: 1, upcoming: 2 }

export function MatchBox({ variant = 'float' }) {
  const { matches } = useMatches()
  if (!matches.length) return null

  const sorted = [...matches].sort((a, b) => (ORDER[a.status] ?? 3) - (ORDER[b.status] ?? 3))
  const isStrip = variant === 'strip'

  return (
    <Box
      as="section"
      aria-label="Partidos"
      w={isStrip ? '100%' : '340px'}
      borderRadius="14px"
      border="1px solid"
      borderColor={LINE}
      overflow="hidden"
      bg={GLASS}
      backdropFilter="blur(16px) saturate(140%)"
      boxShadow="0 20px 50px rgba(0,0,0,0.5)"
    >
      {sorted.map((match, i) => (
        <MatchRow key={match.id} match={match} first={i === 0} />
      ))}
    </Box>
  )
}

export default MatchBox
