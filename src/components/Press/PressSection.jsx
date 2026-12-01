import { useEffect, useRef, useState } from 'react'
import { Box, Flex, Text, Image } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'
import SectionHeading from '../UI/SectionHeading'

gsap.registerPlugin(ScrollTrigger)


const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)'
const HOVER = '@media (hover: hover) and (pointer: fine)'
const initials = (n) => {
  const w = n.split(/\s+/)
  return w.length > 1 ? w.map((x) => x[0]).join('').slice(0, 3).toUpperCase() : n.slice(0, 4).toUpperCase()
}

function MediaLogo({ item, size }) {
  if (item.logo) return <Image src={item.logo} alt="" w={size} h={size} objectFit="contain" borderRadius="4px" />
  return (
    <Text as="span" fontFamily="heading" fontSize={typeof size === 'object' ? { base: '17px', md: '24px' } : '16px'} lineHeight={1} letterSpacing="0.02em">
      {initials(item.media)}
    </Text>
  )
}

export function PressSection() {
  const press = playerData.press
  const sectionRef = useRef(null)
  const tabsRef = useRef(null)
  const first = Math.max(0, press.findIndex((p) => p.featured))
  const [cur, setCur] = useState(first)
  const [shown, setShown] = useState(first) // la nota que se ve (cambia a mitad del barrido)
  const [wipe, setWipe] = useState(false)
  const timer = useRef(null)

  const select = (i, animate = true) => {
    if (i === cur) return
    setCur(i)
    clearTimeout(timer.current)
    if (!animate) {
      setWipe(false)
      setShown(i)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setWipe(true)
    timer.current = setTimeout(() => {
      setShown(i)
      requestAnimationFrame(() => setWipe(false))
    }, reduce ? 120 : 180)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  const onKeyDown = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (cur + d + press.length) % press.length
    select(n, false)
    const tab = tabsRef.current?.children[n]
    tab?.focus()
    tabsRef.current?.scrollTo({ left: tab.offsetLeft - 24 })
  }

  useEffect(() => {
    const el = sectionRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-reveal]',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 78%', once: true } }
      )
    }, el)
    return () => ctx.revert()
  }, [])

  if (!press?.length) return null
  const item = press[shown]

  return (
    <Box as="section" id="press" ref={sectionRef} position="relative" bg="#080C12" px={{ base: 6, md: 12, lg: 20 }} py={{ base: 16, md: 14 }}>
      <Box maxW="1400px" mx="auto">
        <Flex data-reveal justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} direction={{ base: 'column', md: 'row' }} gap={{ base: 0, md: 6 }} sx={{ '& > *': { mb: { md: '24px !important' } } }}>
          <SectionHeading eyebrow="En los medios" title="PREN" accent="SA" />
          
        </Flex>

        {/* Pantalla */}
        <Box
          data-reveal
          id="press-tv"
          role="tabpanel"
          aria-labelledby={`press-tab-${cur}`}
          aria-live="polite"
          position="relative"
          w="100%"
          h={{ md: 'calc(100vh - 340px)' }}
          minH={{ md: '360px' }}
          borderRadius="14px"
          overflow="hidden"
          bg="black"
          sx={{ aspectRatio: { base: '4 / 5', md: 'auto' }, isolation: 'isolate' }}
        >
          <Image
            src={item.photo}
            alt=""
            position="absolute"
            inset={0}
            w="100%"
            h="100%"
            objectFit="cover"
            objectPosition={item.photoPos || '50% 30%'}
            filter={wipe ? 'grayscale(1) blur(6px) brightness(.78)' : 'grayscale(1) contrast(1.08) brightness(.78)'}
            opacity={wipe ? 0 : 1}
            transition={`opacity .45s ${EASE}, filter .45s ${EASE}`}
          />
          <Box position="absolute" inset={0} zIndex={1} pointerEvents="none" bg="linear-gradient(180deg, transparent 55%, rgba(8,12,18,.5))" />

         

          {/* Zócalo */}
          <Box
            position="absolute"
            left={{ base: '12px', md: '20px', lg: '40px' }}
            right={{ base: '12px', md: '20px', lg: 'auto' }}
            maxW={{ lg: 'calc(100% - 80px)' }}
            bottom={{ base: '12px', md: '20px', lg: '36px' }}
            zIndex={2}
            display="grid"
            gridTemplateColumns="auto minmax(0, 1fr) auto"
            alignItems="stretch"
            sx={{ clipPath: wipe ? 'inset(0 100% 0 0)' : 'inset(0)', transition: wipe ? 'none' : `clip-path .32s ${EASE}` }}
          >
            <Flex w={{ base: '56px', md: '88px' }} align="center" justify="center" bg={item.logoBg || 'rgba(245,240,232,.9)'} color="#0b0f15" borderLeftRadius="10px" transition={`background .3s ${EASE}`}>
              <MediaLogo item={item} size={{ base: '44px', md: '64px' }} />
            </Flex>
            <Flex direction="column" justify="center" minW={0} px={{ base: '12px', md: '24px' }} py={{ base: '11px', md: '14px' }} bg="rgba(8,12,18,.52)" backdropFilter="blur(14px) saturate(1.1)">
              <Flex align="center" gap={{ base: '10px', md: '16px' }} wrap="wrap">
                <Text fontFamily="condensed" fontWeight={600} fontSize={{ base: '11px', md: '13px' }} letterSpacing="0.06em" color="#d9d4cb">
                  {item.media}, {item.date.toLowerCase()}
                </Text>
                <Box
                  as="a"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Leer la nota en ${item.media}`}
                  fontFamily="condensed"
                  fontWeight={700}
                  fontSize={{ base: '11px', md: '13px' }}
                  letterSpacing="0.1em"
                  textTransform="uppercase"
                  color="brand.amber"
                  borderBottom="1.5px solid rgba(201,168,76,.5)"
                  pb="3px"
                  transition="border-color .2s ease"
                  sx={{ [HOVER]: { '&:hover': { borderColor: 'brand.amber' } } }}
                >
                  Leer la nota ↗
                </Box>
              </Flex>
              <Text as="h3" mt={{ base: '6px', md: '8px' }} fontFamily="heading" fontSize={{ base: '22px', md: 'clamp(26px, 2.6vw, 42px)' }} lineHeight={0.95} letterSpacing="0.01em" textShadow="0 1px 12px rgba(0,0,0,.25)">
                {item.headline || item.title}
              </Text>
            </Flex>
            {item.stat ? (
              <Flex direction="column" justify="center" gap="4px" minW={{ base: 0, md: '150px' }} px={{ base: '12px', md: '22px' }} py="12px" bg="rgba(201,168,76,.92)" color="#0b0f15" borderRightRadius="10px">
                <Text fontFamily="heading" fontSize={{ base: '32px', md: '46px' }} lineHeight={0.85}>{item.stat}</Text>
                <Text fontFamily="condensed" fontWeight={700} fontSize={{ base: '11px', md: '13px' }} lineHeight={1.1} maxW={{ base: '9ch', md: '14ch' }}>{item.statLabel}</Text>
              </Flex>
            ) : (
              <Box w="10px" bg="rgba(8,12,18,.52)" borderRightRadius="10px" />
            )}
          </Box>
        </Box>

        {/* Canales */}
        <Box
          data-reveal
          ref={tabsRef}
          role="tablist"
          aria-label="Medios"
          onKeyDown={onKeyDown}
          mt="14px"
          display="grid"
          gridTemplateColumns={{ md: `repeat(${press.length}, 1fr)` }}
          gridAutoFlow={{ base: 'column', md: 'row' }}
          gridAutoColumns={{ base: '78%', md: 'auto' }}
          gap="10px"
          overflowX={{ base: 'auto', md: 'visible' }}
          mr={{ base: -6, md: 0 }}
          pr={{ base: 6, md: 0 }}
          sx={{ scrollSnapType: { base: 'x mandatory', md: 'none' }, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
        >
          {press.map((p, i) => {
            const on = i === cur
            return (
              <Flex
                key={p.url}
                as="button"
                type="button"
                role="tab"
                id={`press-tab-${i}`}
                aria-controls="press-tv"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                position="relative"
                align="center"
                gap="14px"
                px="18px"
                py={{ base: '16px', md: '12px' }}
                borderRadius="12px"
                border="1px solid"
                borderColor={on ? 'brand.bone' : 'rgba(245,240,232,.2)'}
                bg={on ? 'brand.bone' : '#0F141C'}
                color={on ? '#0b0f15' : 'brand.bone'}
                textAlign="left"
                transition={`border-color .2s ease, background .2s ease, color .2s ease, transform .16s ${EASE}`}
                _active={{ transform: 'scale(.97)' }}
                _focusVisible={{ outline: '2px solid', outlineColor: 'brand.amber', outlineOffset: '3px' }}
                sx={{
                  scrollSnapAlign: 'start',
                  '&::after': on ? { content: '""', position: 'absolute', left: '18px', right: '18px', top: '-1px', h: '3px', borderRadius: '0 0 3px 3px', bg: 'brand.amber' } : {},
                  [HOVER]: on ? {} : { '&:hover': { borderColor: 'rgba(245,240,232,.5)' } },
                }}
              >
                <Flex boxSize="46px" flex="none" borderRadius="8px" overflow="hidden" bg={p.logoBg || (on ? '#0b0f15' : 'brand.bone')} color={on ? 'brand.bone' : '#0b0f15'} align="center" justify="center" aria-hidden="true" boxShadow={on ? '0 0 0 1px rgba(11,15,21,.15)' : 'none'}>
                  <MediaLogo item={p} size="40px" />
                </Flex>
                <Box minW={0}>
                  <Text fontFamily="condensed" fontWeight={700} fontSize="17px" letterSpacing="0.02em" noOfLines={1}>{p.media}</Text>
                  <Text mt="4px" fontFamily="condensed" fontWeight={500} fontSize="13px" color={on ? '#5d5a55' : 'brand.gray'}>{p.date}</Text>
                </Box>
              </Flex>
            )
          })}
        </Box>
      </Box>
    </Box>
  )
}

export default PressSection
