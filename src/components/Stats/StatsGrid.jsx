import { useEffect, useRef } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'

gsap.registerPlugin(ScrollTrigger)

// Estadísticas · Grilla (opción 8 del rediseño, kit oscuro).
// Arriba: la tarjeta grande con el recorte y el número fuerte de la temporada
// (los goles), y el resto en tarjetas: minutos a lo ancho y la valoración en
// marrón. Abajo: el perfil con el dorsal en contorno y los atributos en radar.
// Los números llegan de API-Football (seasonTiles) y cambian según el puesto,
// así que la grilla se acomoda a la cantidad que haya.

const BORDER = 'rgba(245,240,232,0.16)'
const CARD_BG = '#0F141C'

const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const isLabel = (t, word) => norm(t.label).startsWith(word)

// "2.661'" → { to: 2661, dec: 0, thousands: true, suffix: "'" } para contar hacia arriba
function parseValue(value) {
  const m = String(value ?? '').match(/^([\d.,]+)(.*)$/)
  if (!m) return null
  const raw = m[1]
  const thousands = /^\d{1,3}(\.\d{3})+$/.test(raw)
  const clean = thousands ? raw.replace(/\./g, '') : raw.replace(',', '.')
  const to = parseFloat(clean)
  if (!Number.isFinite(to)) return null
  const dec = thousands ? 0 : (clean.split('.')[1] || '').length
  return { to, dec, thousands, suffix: m[2] }
}
const formatValue = (n, p) =>
  (p.thousands ? Math.round(n).toLocaleString('es-AR') : n.toFixed(p.dec)) + p.suffix

const LONG_LABEL = { minutos: 'Minutos jugados', valoracion: 'Valoración promedio' }

function BigNumber({ value, ...rest }) {
  return (
    <Text
      data-count={value}
      fontFamily="heading"
      lineHeight={0.85}
      letterSpacing="0.01em"
      sx={{ fontVariantNumeric: 'tabular-nums' }}
      {...rest}
    >
      {value}
    </Text>
  )
}

function Label({ children, ...rest }) {
  return (
    <Text
      fontFamily="condensed"
      fontWeight={700}
      fontSize={{ base: '12px', md: '13px' }}
      letterSpacing="0.22em"
      textTransform="uppercase"
      color="brand.gray"
      {...rest}
    >
      {children}
    </Text>
  )
}

function Card({ children, ...rest }) {
  return (
    <Box
      data-card
      position="relative"
      overflow="hidden"
      border="1px solid"
      borderColor={BORDER}
      borderRadius={{ base: '14px', md: '16px' }}
      bg={CARD_BG}
      p={{ base: '18px', md: '24px' }}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      minH={{ base: '128px', md: '190px' }}
      transition="border-color 0.3s ease"
      sx={{ '@media (hover:hover) and (pointer:fine)': { '&:hover': { borderColor: 'rgba(245,240,232,0.35)' } } }}
      {...rest}
    >
      {children}
    </Box>
  )
}

function SeasonTile({ tile }) {
  const key = norm(tile.label)
  const accent = key.startsWith('valoracion')
  const wide = key.startsWith('minutos')
  return (
    <Card
      gridColumn={{ base: accent ? '1 / -1' : 'auto', lg: wide ? 'span 2' : 'auto' }}
      bg={accent ? 'brand.brown' : CARD_BG}
      borderColor={accent ? 'transparent' : BORDER}
    >
      <BigNumber value={tile.value} fontSize={{ base: '52px', md: '64px', xl: '84px' }} color={accent ? '#0B0F15' : 'brand.bone'} />
      <Label mt={4} color={accent ? 'rgba(11,15,21,0.72)' : 'brand.gray'}>
        {LONG_LABEL[key.split(' ')[0]] || tile.label}
      </Label>
    </Card>
  )
}

// Bandera argentina simple (sin emoji, que en Windows se ve como "AR")
function Flag() {
  return (
    <Box as="svg" viewBox="0 0 24 16" w="22px" h="15px" flex="none" borderRadius="2px" aria-hidden="true">
      <rect width="24" height="16" fill="#74ACDF" />
      <rect y="5.33" width="24" height="5.33" fill="#fff" />
      <circle cx="12" cy="8" r="1.6" fill="#F6B40E" />
    </Box>
  )
}

function ProfileCard() {
  const rows = [
    ['Posición', playerData.position],
    ['Pie hábil', playerData.foot],
    ['Edad', `${playerData.age} años`],
    ['Altura y peso', `${playerData.height} · ${playerData.weight}`],
    ['Origen', playerData.birthPlace, playerData.nationality === 'Argentina' ? <Flag /> : null],
    ['Club actual', playerData.currentClub, <Image src={playerData.logoCurrentClub} alt="" w="22px" h="22px" objectFit="contain" />],
  ]
  return (
    <Card justifyContent="flex-start" p={{ base: '22px', md: '30px' }}>
      <Text fontFamily="condensed" fontWeight={700} fontSize="15px" letterSpacing="0.42em" textTransform="uppercase" color="brand.bone">
        Perfil
      </Text>
      <Grid templateColumns="1fr 1fr" gap={{ base: '20px 14px', md: '26px 24px' }} mt={{ base: 6, md: 8 }} position="relative" zIndex={1}>
        {rows.map(([label, value, icon]) => (
          <Box key={label}>
            <Label fontSize="12px" letterSpacing="0.2em" color="brand.brown">{label}</Label>
            <Flex align="center" gap={2} mt={1.5} fontFamily="condensed" fontWeight={600} fontSize={{ base: '16px', md: '18px' }} letterSpacing="0.02em" color="brand.bone">
              {icon}
              <Text as="span">{value}</Text>
            </Flex>
          </Box>
        ))}
      </Grid>
      <Text
        aria-hidden="true"
        position="absolute"
        right="4%"
        bottom={{ base: '-12%', md: '-18%' }}
        fontFamily="heading"
        fontSize={{ base: '200px', md: '260px', xl: '360px' }}
        lineHeight={0.8}
        color="transparent"
        pointerEvents="none"
        sx={{ WebkitTextStroke: '1.5px rgba(201,168,76,0.25)' }}
      >
        {playerData.number}
      </Text>
    </Card>
  )
}

function Radar({ attrs }) {
  const C = [180, 160]
  const R = 110
  const ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / attrs.length
  const pt = (i, v) => [C[0] + R * v * Math.cos(ang(i)), C[1] + R * v * Math.sin(ang(i))]
  const poly = (v) => attrs.map((_, i) => pt(i, v).join(',')).join(' ')
  return (
    <Box
      as="svg"
      viewBox="0 0 360 320"
      w="100%"
      maxW="360px"
      mx="auto"
      role="img"
      aria-label={`Atributos: ${attrs.map((a) => `${a.label} ${a.value}`).join(', ')}`}
    >
      {[0.25, 0.5, 0.75, 1].map((v) => (
        <polygon key={v} points={poly(v)} fill="none" stroke="rgba(245,240,232,0.12)" />
      ))}
      {attrs.map((_, i) => {
        const [x, y] = pt(i, 1)
        return <line key={i} x1={C[0]} y1={C[1]} x2={x} y2={y} stroke="rgba(245,240,232,0.08)" />
      })}
      <polygon
        data-radar
        points={attrs.map((a, i) => pt(i, a.value / 100).join(',')).join(' ')}
        fill="rgba(201,168,76,0.18)"
        stroke="#C9A84C"
        strokeWidth="2"
        style={{ transformOrigin: `${C[0]}px ${C[1]}px` }}
      />
      {attrs.map((a, i) => {
        const [x, y] = pt(i, a.value / 100)
        return <circle key={i} data-dot cx={x} cy={y} r="3.5" fill="#F5F0E8" />
      })}
      {attrs.map((a, i) => {
        const [x, y] = pt(i, 1.2)
        const anchor = Math.abs(x - C[0]) < 5 ? 'middle' : x > C[0] ? 'start' : 'end'
        return (
          <text key={i} x={x} y={y + 4} textAnchor={anchor} fill="#8A8F9E" style={{ font: "700 10px 'Barlow Condensed', sans-serif", letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            {a.label}
          </text>
        )
      })}
    </Box>
  )
}

function AttributesCard() {
  const attrs = playerData.stats
  const best = Math.max(...attrs.map((a) => a.value))
  return (
    <Card justifyContent="flex-start" p={{ base: '22px', md: '30px' }}>
      <Text fontFamily="condensed" fontWeight={700} fontSize="15px" letterSpacing="0.42em" textTransform="uppercase" color="brand.bone">
        Atributos
      </Text>
      <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={5} alignItems="center" mt={3}>
        <Radar attrs={attrs} />
        <Box>
          {attrs.map((a, i) => (
            <Flex
              key={a.label}
              justify="space-between"
              align="baseline"
              py={3}
              borderBottom={i === attrs.length - 1 ? 'none' : '1px solid rgba(245,240,232,0.12)'}
            >
              <Label color={a.value === best ? 'brand.bone' : 'brand.gray'}>{a.label}</Label>
              <Text fontFamily="heading" fontSize="26px" lineHeight={1} color="brand.amber">
                {a.value}
              </Text>
            </Flex>
          ))}
        </Box>
      </Grid>
    </Card>
  )
}

export default function StatsGrid({ tiles }) {
  const ref = useRef(null)

  // El número fuerte va en la tarjeta grande: goles si están, si no el primero.
  const heroIdx = Math.max(0, tiles.findIndex((t) => isLabel(t, 'goles')))
  const hero = tiles[heroIdx]
  // Partidos y minutos primero y la valoración enseguida, como en el diseño; el resto después.
  const rank = (t) => (isLabel(t, 'partidos') ? 0 : isLabel(t, 'minutos') ? 1 : isLabel(t, 'valoracion') ? 2 : 3)
  const rest = tiles.filter((_, i) => i !== heroIdx).map((t, i) => [t, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([t]) => t)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 80%', once: true } })
      tl.from('[data-card]', { y: 18, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07 })
      tl.from('[data-radar]', { scale: 0, duration: 1.1, ease: 'expo.out' }, 0.4)
      tl.from('[data-dot]', { opacity: 0, duration: 0.4, stagger: 0.05 }, 1)
      root.querySelectorAll('[data-count]').forEach((el) => {
        const p = parseValue(el.dataset.count)
        if (!p) return
        const o = { n: 0 }
        tl.to(o, { n: p.to, duration: 1.3, ease: 'power3.out', onUpdate: () => { el.textContent = formatValue(o.n, p) } }, 0.1)
      })
    }, root)
    return () => ctx.revert()
  }, [tiles])

  if (!hero) return null

  return (
    <Box ref={ref}>
      <Grid
        templateColumns={{ base: '1fr 1fr', lg: '1.25fr 1fr 1fr 1fr' }}
        gridAutoFlow="row dense"
        gap={{ base: '10px', md: '12px' }}
      >
        <Card
          gridRow={{ base: 'auto', lg: 'span 2' }}
          gridColumn={{ base: '1 / -1', lg: 'auto' }}
          minH={{ base: '340px', md: '380px' }}
          bg="#0B0A08"
          borderColor="transparent"
          sx={{ '&::after': { content: '""', position: 'absolute', inset: 'auto 0 0 0', h: '40%', bg: 'linear-gradient(transparent, rgba(11,10,8,0.9))', pointerEvents: 'none' } }}
        >
          <BigNumber value={hero.value} position="relative" zIndex={1} fontSize={{ base: '150px', md: '180px', xl: '220px' }} color="brand.amber" />
          <Image
            src={playerData.image}
            alt={`${playerData.name} ${playerData.fullName} con la camiseta de Platense`}
            position="absolute"
            right={{ base: '-2%', lg: '-4%' }}
            bottom={0}
            h={{ base: '94%', lg: '96%' }}
            w="auto"
            maxW="none"
            filter="drop-shadow(0 20px 40px rgba(0,0,0,0.8))"
            loading="lazy"
          />
          <Text position="relative" zIndex={2} maxW="13ch" fontFamily="condensed" fontWeight={700} fontSize={{ base: '16px', md: '19px' }} lineHeight={1.2} color="brand.bone">
            {hero.label} en la temporada
          </Text>
        </Card>
        {rest.map((t) => (
          <SeasonTile key={t.label} tile={t} />
        ))}
      </Grid>

      <Grid templateColumns={{ base: '1fr', lg: '1fr 1.25fr' }} gap={{ base: '10px', md: '12px' }} mt={{ base: '10px', md: '12px' }}>
        <ProfileCard />
        <AttributesCard />
      </Grid>
    </Box>
  )
}
