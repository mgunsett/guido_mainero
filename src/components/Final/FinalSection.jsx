import { useEffect, useRef } from 'react'
import { Box, Flex, Grid, Heading, Image, Text } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { finalData } from '../../data/finalData'
import { playerData } from '../../data/playerData'
import useCountdown from '../../hooks/useCountdown'
import FinalCountdown from './FinalCountdown'
import { RoundTicket, FinalTicket } from './Ticket'

gsap.registerPlugin(ScrollTrigger)

const eyebrow = {
  fontFamily: 'condensed',
  fontSize: '12px',
  fontWeight: 700,
  letterSpacing: '0.28em',
  textTransform: 'uppercase',
  color: 'brand.amber',
}
const gutter = { base: 5, md: 12, lg: 20 }

export default function FinalSection() {
  const ref = useRef(null)
  const rowRef = useRef(null)
  const { club, final, path, photo } = finalData
  const ownCrest = playerData.logoCurrentClub
  // Un solo reloj para la tarjeta y la entrada de la final (estado upcoming, live o past)
  const countdown = useCountdown(final.kickoff)

  // Una sola animación: las entradas se reparten una tras otra al aparecer.
  useEffect(() => {
    const row = rowRef.current
    if (!row || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from(row.children, {
        opacity: 0,
        y: 40,
        rotate: -3,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.07,
        clearProps: 'transform,opacity', // deja libre el hover (translateY) al terminar
        scrollTrigger: { trigger: row, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <Box
      as="section"
      id="final"
      ref={ref}
      aria-labelledby="final-title"
      position="relative"
      zIndex={20}
      bg="brand.dark"
      color="brand.bone"
      overflow="clip"
      sx={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 140px)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, #000 140px)',
      }}
    >
      {/* Banda con la foto, el partido y la cuenta regresiva */}
      <Flex
        position="relative"
        minH="640px"
        direction={{ base: 'column', xl: 'row' }}
        align={{ base: 'flex-start', xl: 'flex-end' }}
        justify="flex-end"
        gap="28px"
        px={gutter}
        pt="160px"
        pb={{ base: 10, md: 16 }}
        overflow="hidden"
        _after={{
          content: '""',
          position: 'absolute',
          inset: 0,
          bg: {
            base: 'linear-gradient(0deg,#080C12 0%,rgba(8,12,18,.85) 26%,rgba(8,12,18,.45) 48%,rgba(8,12,18,.1) 68%,transparent 80%)',
            md: 'linear-gradient(90deg,rgba(8,12,18,.95) 0%,rgba(8,12,18,.7) 38%,transparent 70%),linear-gradient(0deg,#080C12 0%,transparent 40%)',
          },
        }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          position="absolute"
          inset={0}
          w="100%"
          h="100%"
          objectFit="cover"
          objectPosition={{ base: photo.posMobile, md: photo.pos }}
          filter="saturate(.85) brightness(.8)"
        />
        <Box position="relative" zIndex={1} flex={{ base: 'none', xl: 1 }} minW={0}>
          <Text {...eyebrow}>{finalData.kicker} · Final</Text>
          <Heading
            as="h2"
            id="final-title"
            fontFamily="heading"
            fontWeight={400}
            fontSize={{ base: '72px', md: 'clamp(70px, 8.6vw, 140px)' }}
            lineHeight={0.84}
            letterSpacing="0.02em"
            textTransform="uppercase"
            mt={3}
          >
            {club}
            <Box as="span" display="block" fontSize={{ base: '48px', md: 'clamp(40px, 4vw, 60px)' }} color="transparent" sx={{ WebkitTextStroke: '1.5px #C9A84C' }}>
              vs {final.rival.short}
            </Box>
          </Heading>
          <Flex  flexDirection="column" mt="22px" fontFamily="condensed" fontSize={{base: "10px", md:"15px"}} fontWeight={600} letterSpacing="0.14em" textTransform="uppercase">
            <Box as="b" color="brand.amber" fontWeight={600}>{final.date} · {final.time} hs</Box>
            <Box as="span" display={{ base: 'block', md: 'inline' }}>Estadio {final.venue}</Box>
          </Flex>
        </Box>
        <Box position="relative" zIndex={1} w={{ base: '100%', xl: 'auto' }}>
          <FinalCountdown countdown={countdown} />
        </Box>
      </Flex>

      {/* Camino: una entrada por ronda y la de la final */}
      <Box px={gutter} pt={{ base: 5, md: 8 }} pb={{ base: 16, md: 24 }}>
        <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} gap={5} mb={{ base: 6, md: 8 }}>
          <Box>
            <Text {...eyebrow}>{finalData.kicker}</Text>
            <Heading as="h3" fontFamily="heading" fontWeight={400} fontSize="clamp(40px, 4vw, 60px)" lineHeight={0.9} letterSpacing="0.02em" textTransform="uppercase">
              {finalData.title}
            </Heading>
          </Box>
        </Flex>

        <Grid
          ref={rowRef}
          templateColumns={{ base: '1fr', md: 'repeat(3, minmax(0, 1fr))', xl: 'repeat(5, minmax(0, 1fr)) minmax(0, 1.25fr)' }}
          gap={{ base: '10px', md: '14px' }}
          alignItems="end"
        >
          {path.map((m) => (
            <RoundTicket key={m.round} match={m} club={club} ownCrest={ownCrest} />
          ))}
          <FinalTicket final={final} club={club} ownCrest={ownCrest} competition={finalData.competition} live={countdown.status === 'live'} />
        </Grid>
      </Box>
    </Box>
  )
}
