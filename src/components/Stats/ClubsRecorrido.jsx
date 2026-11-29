import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box, Flex, Image, Text } from '@chakra-ui/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'

gsap.registerPlugin(ScrollTrigger)

// Clubes · Recorrido (opción 8 del rediseño, kit oscuro).
// La trayectoria en un encuadre grande: del club actual (izquierda) al debut
// (derecha). Cada escudo es una parada sobre una línea dorada y tiene una
// tarjeta alta con los años, el nombre, el país, el vínculo, los títulos y el
// escudo gigante de fondo (club.ghost si el escudo necesita una versión aparte).
// Se recorre con flechas, arrastrando o deslizando; la regla de abajo marca los años.

const GAP = 28
const firstYear = (years = '') => parseInt(String(years).match(/\d{4}/)?.[0], 10)
const country = (c = '') => c.replace(/^liga\s+/i, '')

function CupIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M7 4h10v5a5 5 0 01-10 0z" />
      <path d="M7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3M12 14v4M8 20h8" />
    </svg>
  )
}

function Stop({ club, current }) {
  const tag = club.info
  return (
    <Box
      as="article"
      data-stop
      position="relative"
      flex="none"
      w={{ base: 'min(80vw, 320px)', md: 'clamp(300px, 26vw, 380px)' }}
      display="flex"
      flexDirection="column"
      alignItems="center"
      sx={{
        scrollSnapAlign: 'start',
        '@media (hover:hover) and (pointer:fine)': {
          '&:hover [data-card]': { transform: 'translateY(-6px)', borderColor: 'rgba(245,240,232,0.25)' },
          '&:hover [data-node]': { transform: 'translateY(-4px)', borderColor: 'brand.brown' },
          '&:hover [data-ghost]': { opacity: 0.13, transform: 'scale(1.04) rotate(-3deg)' },
        },
      }}
    >
      {/* Parada: el escudo sobre la línea */}
      <Flex
        data-node
        position="relative"
        zIndex={1}
        w={{ base: '92px', md: '112px' }}
        h={{ base: '92px', md: '112px' }}
        borderRadius="full"
        align="center"
        justify="center"
        bg="brand.dark"
        border={current ? '2px solid' : '1px solid'}
        borderColor={current ? 'brand.amber' : 'rgba(156,117,90,0.45)'}
        boxShadow={
          current
            ? '0 0 0 10px #080C12, 0 0 0 11px rgba(201,168,76,0.3), 0 0 40px rgba(201,168,76,0.25)'
            : '0 0 0 10px #080C12, 0 10px 24px rgba(0,0,0,0.5)'
        }
        transition="transform .4s cubic-bezier(0.23,1,0.32,1), border-color .3s"
      >
        <Image src={club.escudo} alt={`Escudo de ${club.name}`} w="62%" h="62%" objectFit="contain" draggable={false} />
      </Flex>

      {/* Tarjeta */}
      <Box
        data-card
        position="relative"
        mt="28px"
        w="100%"
        minH={{ base: '320px', md: '360px' }}
        borderRadius="18px"
        border="1px solid"
        borderColor={current ? 'rgba(201,168,76,0.4)' : 'rgba(245,240,232,0.12)'}
        bg={current ? 'linear-gradient(180deg,#1c1913,#0f1117 70%)' : 'linear-gradient(180deg,#121822,#0d1219)'}
        p={{ base: '24px 22px', md: '30px 28px' }}
        overflow="hidden"
        display="flex"
        flexDirection="column"
        transition="transform .4s cubic-bezier(0.23,1,0.32,1), border-color .3s"
        sx={{ '&::before': { content: '""', position: 'absolute', left: '50%', top: '-29px', w: '1px', h: '28px', bg: 'rgba(245,240,232,0.15)' } }}
      >
        <Image
          data-ghost
          src={club.ghost || club.escudo}
          alt=""
          aria-hidden="true"
          position="absolute"
          right="-18%"
          bottom="-16%"
          w="78%"
          opacity={current ? 0.1 : 0.07}
          filter="grayscale(1) brightness(1.6)"
          pointerEvents="none"
          draggable={false}
          transition="opacity .4s, transform .6s cubic-bezier(0.23,1,0.32,1)"
        />
        <Text position="relative" fontFamily="heading" fontSize={{ base: '40px', md: 'clamp(40px, 3.4vw, 54px)' }} lineHeight={0.9} letterSpacing="0.01em" color={current ? 'brand.amber' : 'brand.brown'}>
          {club.years}
        </Text>
        <Text as="h3" position="relative" mt="14px" fontFamily="heading" fontSize={{ base: '32px', md: 'clamp(32px, 2.6vw, 42px)' }} lineHeight={0.95} letterSpacing="0.01em" color="brand.bone">
          {club.name}
        </Text>
        <Flex position="relative" wrap="wrap" gap={2} mt="18px">
          {current && (
            <Text fontFamily="condensed" fontWeight={700} fontSize="12px" letterSpacing="0.18em" textTransform="uppercase" px="10px" py="6px" borderRadius="full" bg="brand.amber" color="brand.dark">
              Actual
            </Text>
          )}
          {[country(club.country), tag].filter(Boolean).map((t, i) => (
            <Text
              key={t}
              fontFamily="condensed"
              fontWeight={700}
              fontSize="12px"
              letterSpacing="0.18em"
              textTransform="uppercase"
              px="10px"
              py="6px"
              borderRadius="full"
              border="1px solid"
              borderColor={i ? 'rgba(156,117,90,0.5)' : 'rgba(245,240,232,0.15)'}
              bg={i ? 'rgba(156,117,90,0.14)' : 'transparent'}
              color={i ? 'brand.bone' : 'brand.gray'}
            >
              {t}
            </Text>
          ))}
        </Flex>
        {club.titles?.length > 0 && (
          <Flex position="relative" mt="auto" pt="22px" borderTop="1px solid rgba(245,240,232,0.1)" align="center" gap={3} color="brand.amber">
            <CupIcon />
            <Box>
              <Text fontFamily="condensed" fontWeight={700} fontSize="12px" letterSpacing="0.22em" textTransform="uppercase" color="brand.amber">
                Campeón
              </Text>
              <Text fontFamily="condensed" fontWeight={600} fontSize="18px" letterSpacing="0.04em" color="brand.bone">
                {club.titles.join(' · ')}
              </Text>
            </Box>
          </Flex>
        )}
      </Box>
    </Box>
  )
}

export default function ClubsRecorrido() {
  const clubs = playerData.clubs
  const railRef = useRef(null)
  const rowRef = useRef(null)
  const [edges, setEdges] = useState({ left: false, right: true })
  const [bar, setBar] = useState({ w: 30, x: 0 })
  const [ticks, setTicks] = useState([])
  const [rowW, setRowW] = useState(0)

  const countries = new Set(clubs.map((c) => country(c.country))).size
  const titles = clubs.reduce((a, c) => a + (c.titles?.length || 0), 0)
  const debut = Math.min(...clubs.map((c) => firstYear(c.years)).filter(Number.isFinite))

  const update = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const f = max > 0 ? el.scrollLeft / max : 0
    const w = el.clientWidth / el.scrollWidth
    setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft < max - 4 })
    setBar({ w: w * 100, x: f * (1 / w - 1) * 100 })
  }, [])

  // Regla de años: un año debajo de cada parada
  const measure = useCallback(() => {
    const stops = rowRef.current?.querySelectorAll('[data-stop]') || []
    setRowW(rowRef.current?.scrollWidth || 0)
    setTicks([...stops].map((s, i) => ({ left: s.offsetLeft + s.offsetWidth / 2, year: firstYear(clubs[i].years) })))
    update()
  }, [clubs, update])

  useLayoutEffect(() => { measure() }, [measure])

  useEffect(() => {
    const el = railRef.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    // Arrastrar con el mouse (en touch el scroll es nativo)
    let down = false; let x0 = 0; let s0 = 0; let moved = false
    const onDown = (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft }
    const onMove = (e) => {
      if (!down) return
      if (Math.abs(e.clientX - x0) > 4) { moved = true; el.style.scrollSnapType = 'none'; el.style.cursor = 'grabbing' }
      el.scrollLeft = s0 - (e.clientX - x0)
    }
    const onUp = () => { if (!down) return; down = false; el.style.scrollSnapType = ''; el.style.cursor = '' }
    const onClick = (e) => { if (moved) { e.preventDefault(); e.stopPropagation() } }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
    }
  }, [update, measure])

  // Entrada: la línea se dibuja y las paradas suben en orden
  useEffect(() => {
    const row = rowRef.current
    if (!row || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 80%', once: true } })
      tl.from('[data-line]', { scaleX: 0, transformOrigin: 'left center', duration: 1.6, ease: 'power2.inOut' })
      tl.from('[data-stop]', { y: 26, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.09 }, 0.2)
    }, row)
    return () => ctx.revert()
  }, [])

  const scrollStep = (dir) => {
    const el = railRef.current
    const stop = rowRef.current?.querySelector('[data-stop]')
    if (!el || !stop) return
    el.scrollBy({ left: dir * (stop.offsetWidth + GAP), behavior: 'smooth' })
  }

  const summary = [
    [clubs.length, 'Clubes'],
    [countries, 'Países'],
    ...(titles ? [[titles, titles > 1 ? 'Títulos' : 'Título', true]] : []),
    ...(Number.isFinite(debut) ? [[debut, 'Debut']] : []),
  ]

  return (
    <Box id="clubes" mt={{ base: 20, md: 28 }}>
      {/* Encabezado: título, totales y flechas */}
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} gap={{ base: 6, md: 6 }} mb={{ base: 7, md: 10 }}>
        <Box>
          <Text fontFamily="condensed" fontSize="11px" letterSpacing="0.36em" textTransform="uppercase" color="brand.brown" mb={3}>
            Trayectoria · {clubs.length} clubes
          </Text>
          <Text fontFamily="heading" fontSize={{ base: '5xl', md: '7xl' }} lineHeight={0.95} letterSpacing="0.01em">
            CLU<Box as="span" color="brand.brown">BES</Box>
          </Text>
        </Box>
        <Flex w={{ base: '100%', md: 'auto' }} justify="space-between" align="flex-end" gap={{ base: 4, md: 10 }}>
          <Flex gap={{ base: 4, md: 7 }}>
            {summary.map(([n, l, gold]) => (
              <Box key={l}>
                <Text fontFamily="heading" fontSize={{ base: '34px', md: '44px' }} lineHeight={0.9} color={gold ? 'brand.amber' : 'brand.bone'} mb={1}>
                  {n}
                </Text>
                <Text fontFamily="condensed" fontWeight={700} fontSize={{ base: '11px', md: '13px' }} letterSpacing="0.2em" textTransform="uppercase" color="brand.gray">
                  {l}
                </Text>
              </Box>
            ))}
          </Flex>
          <Flex gap={2}>
            {[
              { dir: -1, Icon: FaChevronLeft, on: edges.left, label: 'Clubes anteriores' },
              { dir: 1, Icon: FaChevronRight, on: edges.right, label: 'Clubes siguientes' },
            ].map(({ dir, Icon, on, label }) => (
              <Box
                key={label}
                as="button"
                type="button"
                aria-label={label}
                onClick={() => scrollStep(dir)}
                disabled={!on}
                w={{ base: '46px', md: '52px' }}
                h={{ base: '46px', md: '52px' }}
                borderRadius="full"
                border="1px solid rgba(245,240,232,0.2)"
                display="grid"
                placeItems="center"
                color="brand.bone"
                opacity={on ? 1 : 0.3}
                cursor={on ? 'pointer' : 'default'}
                transition="transform .16s ease-out, background .2s, border-color .2s"
                _active={{ transform: on ? 'scale(0.94)' : 'none' }}
                sx={{ '@media (hover:hover) and (pointer:fine)': { '&:not(:disabled):hover': { bg: 'brand.brown', borderColor: 'brand.brown' } } }}
              >
                <Icon size={14} />
              </Box>
            ))}
          </Flex>
        </Flex>
      </Flex>

      {/* Carril */}
      <Box
        ref={railRef}
        className="no-scrollbar"
        overflowX="auto"
        mx={{ base: -6, md: -12, lg: -20 }}
        px={{ base: 6, md: 12, lg: 20 }}
        cursor="grab"
        sx={{ scrollSnapType: 'x mandatory', scrollPaddingInline: { base: '24px', md: '48px', lg: '80px' } }}
      >
        <Flex ref={rowRef} position="relative" gap={`${GAP}px`} w="max-content" pb="10px">
          <Box position="absolute" left={0} right={0} top={{ base: '46px', md: '56px' }} h="2px" bg="rgba(245,240,232,0.12)">
            <Box data-line position="absolute" inset={0} bg="linear-gradient(90deg, #C9A84C 0%, #9c755a 100%)" />
          </Box>
          {clubs.map((club, i) => (
            <Stop key={`${club.name}-${club.years}`} club={club} current={i === 0} />
          ))}
        </Flex>
        <Box display={{ base: 'none', md: 'block' }} position="relative" mt="34px" h="44px" w={rowW ? `${rowW}px` : 'auto'}>
          {ticks.map((t, i) => (
            <Flex key={i} position="absolute" top={0} left={`${t.left}px`} transform="translateX(-50%)" direction="column" align="center" fontFamily="condensed" fontWeight={700} fontSize="12px" letterSpacing="0.14em" color="brand.gray">
              <Box w="1px" h="10px" bg="rgba(245,240,232,0.2)" mb="6px" />
              {t.year}
            </Flex>
          ))}
        </Box>
      </Box>

      {/* Avance del carril */}
      <Box h="2px" borderRadius="2px" bg="rgba(245,240,232,0.1)" mt="6px" overflow="hidden">
        <Box h="100%" w={`${bar.w}%`} bg="brand.bone" transform={`translateX(${bar.x}%)`} transition="transform .15s linear" />
      </Box>
    </Box>
  )
}
