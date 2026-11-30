import { useEffect, useRef, useState } from 'react'
import { Box, Flex, Text, Image } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { FiHeart, FiMessageCircle, FiSend, FiMoreHorizontal } from 'react-icons/fi'
import { FaInstagram, FaPlay } from 'react-icons/fa6'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'
import SectionHeading from '../UI/SectionHeading'
import { ReelModal } from './ReelModal'

gsap.registerPlugin(ScrollTrigger)

// Videos · Transmisión: el highlight como una repetición de TV (rótulo REPLAY y zócalo con el escudo,
// el título y la duración) que se reproduce en el lugar, y abajo los 3 reels como posteos de Instagram.

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)'
const HOVER = '@media (hover: hover) and (pointer: fine)'

const blink = keyframes`
  50% { opacity: 0.25; }
`

function Screen({ video }) {
  const [playing, setPlaying] = useState(false)
  const play = () => setPlaying(true)

  return (
    <Box
      data-screen
      position="relative"
      borderRadius="10px"
      overflow="hidden"
      bg="black"
      cursor={playing ? 'default' : 'pointer'}
      role={playing ? undefined : 'button'}
      tabIndex={playing ? -1 : 0}
      aria-label={playing ? undefined : `Reproducir ${video.title}`}
      onClick={playing ? undefined : play}
      onKeyDown={(e) => {
        if (!playing && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          play()
        }
      }}
      sx={{
        aspectRatio: { base: '4 / 5', md: '16 / 9' },
        [HOVER]: {
          '&:hover [data-play]': {
            transform: 'translate(-50%, -50%) scale(1.07)',
            bg: 'brand.amber',
            color: '#0b0f15',
            borderColor: 'transparent',
          },
        },
      }}
    >
      <Image
        src={video.cover}
        alt={video.title}
        position="absolute"
        inset={0}
        w="100%"
        h="100%"
        objectFit="cover"
        objectPosition="50% 30%"
        filter="brightness(.78)"
      />
      <Box
        position="absolute"
        inset={0}
        bg="linear-gradient(180deg, transparent 55%, rgba(0,0,0,.65))"
        pointerEvents="none"
      />

      {/* REPLAY */}
      <Flex
        position="absolute"
        left={{ base: 4, md: 6 }}
        top={{ base: 4, md: 5 }}
        zIndex={2}
        align="center"
        gap="10px"
        fontFamily="condensed"
        fontWeight={700}
        fontSize={{ base: '12px', md: '14px' }}
        letterSpacing="0.3em"
        color="white"
      >
        <Box
          w="10px"
          h="10px"
          borderRadius="full"
          bg="#e5484d"
          animation={`${blink} 1.6s ease-in-out infinite`}
          sx={{ '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}
        />
        REPLAY
      </Flex>

      {/* Play */}
      <Flex
        data-play
        aria-hidden="true"
        position="absolute"
        left="50%"
        top="44%"
        transform="translate(-50%, -50%)"
        zIndex={2}
        w={{ base: '76px', md: '88px' }}
        h={{ base: '76px', md: '88px' }}
        borderRadius="full"
        border="2px solid rgba(245,240,232,.8)"
        bg="rgba(8,12,18,.35)"
        backdropFilter="blur(6px)"
        color="white"
        align="center"
        justify="center"
        transition={`transform .25s ${EASE}, background .25s ease, color .25s ease`}
      >
        <Box as={FaPlay} fontSize={{ base: '24px', md: '28px' }} ml="4px" />
      </Flex>

      {/* Zócalo */}
      <Flex
        data-lt
        position="absolute"
        left={{ base: 3, md: 6 }}
        right={{ base: 3, md: 6 }}
        bottom={{ base: 3, md: 6 }}
        zIndex={3}
        h={{ base: '62px', md: '74px' }}
        borderRadius="6px"
        overflow="hidden"
        boxShadow="0 18px 40px rgba(0,0,0,.55)"
      >
        <Flex flex="none" w={{ base: '58px', md: '74px' }} bg="brand.bone" align="center" justify="center">
          <Image
            src={playerData.logoCurrentClub}
            alt={playerData.currentClub}
            w={{ base: '38px', md: '48px' }}
            h={{ base: '38px', md: '48px' }}
            objectFit="contain"
          />
        </Flex>
        <Flex flex="1" minW={0} direction="column" justify="center" px={{ base: '14px', md: '22px' }} bg="brand.brown" color="white">
          <Text
            fontFamily="condensed"
            fontWeight={700}
            fontSize={{ base: '11px', md: '12px' }}
            letterSpacing={{ base: '0.12em', md: '0.24em' }}
            textTransform="uppercase"
            opacity={0.8}
            noOfLines={1}
          >
            {video.source}
          </Text>
          <Text fontFamily="heading" fontSize={{ base: '28px', md: '36px' }} lineHeight={0.95} noOfLines={1}>
            {video.title}
          </Text>
        </Flex>
        <Flex flex="none" px={{ base: '14px', md: '24px' }} bg="#0b0f15" align="center" fontFamily="heading" fontSize={{ base: '26px', md: '34px' }} color="brand.amber">
          {video.duration}
        </Flex>
      </Flex>

      {/* Video en el lugar */}
      {playing && (
        <Box
          as="iframe"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          position="absolute"
          inset={0}
          w="100%"
          h="100%"
          border={0}
          zIndex={6}
        />
      )}
    </Box>
  )
}

// Tilde de cuenta verificada (insignia azul de Instagram)
function VerifiedBadge({ size = '14px', ...props }) {
  return (
    <Box as="svg" viewBox="0 0 40 40" boxSize={size} flex="none" role="img" aria-label="Cuenta verificada" {...props}>
      <path
        fill="#0095F6"
        fillRule="evenodd"
        d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z"
      />
    </Box>
  )
}

function ReelPost({ reel, user, onOpen }) {
  const icon = { boxSize: '22px' }
  return (
    <Box
      data-post
      as="button"
      type="button"
      onClick={() => onOpen(reel)}
      aria-label={`Ver reel: ${reel.title}`}
      display="block"
      w="100%"
      textAlign="left"
      cursor="pointer"
      borderRadius="12px"
      bg="#0F141C"
      border="1px solid rgba(245,240,232,.12)"
      overflow="hidden"
      color="brand.bone"
      transition="border-color .3s ease"
      flex={{ base: '0 0 78vw', md: 'initial' }}
      sx={{
        scrollSnapAlign: 'center',
        [HOVER]: {
          '&:hover': { borderColor: 'rgba(201,168,76,.35)' },
          '&:hover [data-cover]': { transform: 'scale(1.05)' },
        },
      }}
    >
      <Flex align="center" gap="10px" px="14px" py="12px">
        <Image
          src={playerData.image}
          alt=""
          w="32px"
          h="32px"
          borderRadius="full"
          objectFit="cover"
          objectPosition="50% 15%"
          outline="2px solid"
          outlineColor="brand.amber"
          outlineOffset="2px"
        />
        <Flex align="center" gap="4px">
          <Text fontFamily="condensed" fontWeight={700} fontSize="14px">
            {user}
          </Text>
          <VerifiedBadge />
        </Flex>
        <Box as={FiMoreHorizontal} ml="auto" opacity={0.8} />
      </Flex>

      <Box position="relative" overflow="hidden" sx={{ aspectRatio: '4 / 5' }}>
        <Image
          data-cover
          src={reel.cover}
          alt=""
          loading="lazy"
          w="100%"
          h="100%"
          objectFit="cover"
          objectPosition={reel.pos}
          transition={`transform 1s ${EASE}`}
        />
        <Flex
          position="absolute"
          right="12px"
          top="12px"
          w="30px"
          h="30px"
          borderRadius="8px"
          bg="rgba(8,12,18,.65)"
          align="center"
          justify="center"
        >
          <Box as={FaPlay} fontSize="12px" ml="2px" />
        </Flex>
      </Box>

      <Flex gap="16px" px="14px" pt="12px" pb="4px" aria-hidden="true">
        <Box as={FiHeart} {...icon} />
        <Box as={FiMessageCircle} {...icon} />
        <Box as={FiSend} {...icon} />
      </Flex>
      <Box px="14px" pt="4px" pb="16px">
        <Text fontSize="14px" lineHeight={1.4} color="rgba(245,240,232,.85)">
          <Box as="span" fontWeight={500} color="brand.bone" mr="6px">
            {user}
            <VerifiedBadge size="12px" display="inline-block" verticalAlign="-1px" ml="3px" />
          </Box>
          {reel.title}
        </Text>
        <Text
          mt="4px"
          fontFamily="condensed"
          fontWeight={700}
          fontSize="12px"
          letterSpacing="0.2em"
          textTransform="uppercase"
          color="brand.amber"
        >
          {reel.tag}
        </Text>
      </Box>
    </Box>
  )
}

export function VideosSection() {
  const video = playerData.videos[0]
  const reels = playerData.reels || []
  const ig = playerData.instagram
  const wrapRef = useRef(null)
  const [activeReel, setActiveReel] = useState(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.set('[data-screen]', { opacity: 0, y: 24 })
      gsap.set('[data-lt]', { clipPath: 'inset(0 100% 0 0)' })
      gsap.set('[data-post]', { opacity: 0, y: 26 })
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 80%', once: true }, defaults: { ease: 'power3.out' } })
        .to('[data-screen]', { opacity: 1, y: 0, duration: 1 })
        .to('[data-lt]', { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power4.out' }, 0.45)
        .to('[data-post]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.6)
    }, el)
    return () => ctx.revert()
  }, [])

  if (!video) return null

  return (
    <Box
      as="section"
      id="videos"
      position="relative"
      bg="#080C12"
      px={{ base: 6, md: 12, lg: 20 }}
      py={{ base: 20, md: 28 }}
      overflow="hidden"
    >
      <Box className="deco-grid" />
      <Box position="relative" zIndex={1} maxW="1240px" mx="auto" ref={wrapRef}>
        <SectionHeading eyebrow="Temporada 2026" title="VIDE" accent="OS" />

        <Screen video={video} />

        {reels.length > 0 && (
          <>
            <Flex justify="space-between" align="center" gap={4} mt={{ base: 10, md: 14 }} mb={{ base: 4, md: 6 }}>
              <Text fontFamily="condensed" fontWeight={700} fontSize="15px" letterSpacing="0.42em" textTransform="uppercase">
                En Instagram
              </Text>
              <Flex
                as="a"
                href={ig.url}
                target="_blank"
                rel="noopener noreferrer"
                align="center"
                gap={2}
                h="42px"
                px="18px"
                borderRadius="full"
                border="1px solid rgba(245,240,232,.12)"
                fontFamily="condensed"
                fontWeight={700}
                fontSize="13px"
                letterSpacing="0.14em"
                textTransform="uppercase"
                transition="border-color .2s ease"
                sx={{ [HOVER]: { '&:hover': { borderColor: 'rgba(201,168,76,.5)' } } }}
              >
                <Box as={FaInstagram} />
                <Box as="span" display={{ base: 'none', md: 'inline' }}>
                  Seguir a
                </Box>
                @{ig.user}
              </Flex>
            </Flex>

            <Box
              display={{ base: 'flex', md: 'grid' }}
              gridTemplateColumns={{ md: 'repeat(3, 1fr)' }}
              gap={{ base: 3, md: 5 }}
              overflowX={{ base: 'auto', md: 'visible' }}
              mx={{ base: -6, md: 0 }}
              px={{ base: 6, md: 0 }}
              pb={{ base: 2, md: 0 }}
              sx={{ scrollSnapType: { base: 'x mandatory', md: 'none' }, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
            >
              {reels.map((r) => (
                <ReelPost key={r.title} reel={r} user={ig.user} onOpen={setActiveReel} />
              ))}
            </Box>
            <ReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
          </>
        )}
      </Box>
    </Box>
  )
}

export default VideosSection
