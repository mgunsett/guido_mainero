import { useEffect, useRef } from 'react'
import { Box, Flex, Text, Image, Link } from '@chakra-ui/react'
import { FaInstagram } from 'react-icons/fa6'
import { FiArrowUp } from 'react-icons/fi'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import sportfolioWeb from '../../assets/sportfolio_web.webp'
import { playerData } from '../../data/playerData'


gsap.registerPlugin(ScrollTrigger)

const HOVER = '@media (hover: hover) and (pointer: fine)'

// Volver arriba: con Lenis si está activo; si no, scroll nativo (sin animación con movimiento reducido)
function toTop() {
  if (window.__lenis) return window.__lenis.scrollTo(0)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

// Footer "Pulido": una sola línea con el logo, las redes, los derechos, Volver arriba y el crédito de desarrollo.
export default function Footer() {
  const [ig, tm] = playerData.socialMedia
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          force3D: false, // avoid a leftover 3D layer that blurs text
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 95%',
            toggleActions: 'play none none none',
            once: true,
          },
          // strip the inline transform once done → text renders crisp
          onComplete: () => gsap.set(ref.current, { clearProps: 'transform' }),
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <Box
      ref={ref}
      as="footer"
      bg="#050810"
      borderTop="1px solid rgba(255,255,255,0.05)"
      py={{ base: 10, md: 9 }}
      px={{ base: 6, md: 12, lg: 20 }}
    >
      <Flex
        direction={{ base: 'column', md: 'row' }}
        align="center"
        justify="space-between"
        flexWrap="wrap"
        gap={4}
      >
        <Box
          as="a"
          href="#hero"
          style={{ textDecoration: 'none' }}
        >
          <Text
            fontFamily="'Bebas Neue', sans-serif"
            fontSize="36px"
            letterSpacing="0.08em"
            color="white"
          >
            GM
            <Box as="span" color="brand.brown" ml="1px">_</Box>
          </Text>
        </Box>

        <Flex direction={{ base: 'column', md: 'row' }} align="center" gap={{ base: 4, md: 5 }}>
          <Flex gap={2}>
            {ig && (
              <Box as="a" href={ig.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" boxSize="40px" borderRadius="full" border="1px solid rgba(245,240,232,.12)" display="grid" placeItems="center" color="brand.amber" fontSize="17px" transition="border-color .3s ease" sx={{ [HOVER]: { '&:hover': { borderColor: 'brand.amber' } } }}>
                <FaInstagram />
              </Box>
            )}
            {tm && (
              <Box as="a" href={tm.url} target="_blank" rel="noopener noreferrer" aria-label="Transfermarkt" boxSize="40px" borderRadius="full" border="1px solid rgba(245,240,232,.12)" display="grid" placeItems="center" transition="border-color .3s ease" sx={{ [HOVER]: { '&:hover': { borderColor: 'brand.amber' } } }}>
                <Image src={tm.image} alt="" w="18px" h="18px" objectFit="contain" />
              </Box>
            )}
          </Flex>
        <Text
          fontFamily="'Barlow Condensed', sans-serif"
          fontSize="12px"
          letterSpacing="0.12em"
          textTransform="uppercase"
          color="whiteAlpha.300"
          textAlign="center"
        >
          © 2026 Guido Mainero · Todos los derechos reservados
        </Text>
        </Flex>

        <Flex align="center" gap={{ base: 5, md: 7 }}>
        <Flex
          as="button"
          type="button"
          onClick={toTop}
          align="center"
          gap={3}
          fontFamily="'Barlow Condensed', sans-serif"
          fontSize="12px"
          fontWeight={700}
          letterSpacing="0.18em"
          textTransform="uppercase"
          color="whiteAlpha.700"
          transition="color .25s ease"
          sx={{ [HOVER]: { '&:hover': { color: 'brand.amber' }, '&:hover .up': { borderColor: 'brand.amber', transform: 'translateY(-2px)' } } }}
          _focusVisible={{ outline: '2px solid', outlineColor: 'brand.amber', outlineOffset: '4px' }}
        >
          Volver arriba
          <Box className="up" as="span" boxSize="38px" borderRadius="full" border="1px solid rgba(245,240,232,.2)" display="grid" placeItems="center" fontSize="15px" transition="border-color .25s ease, transform .25s cubic-bezier(0.23,1,0.32,1)">
            <FiArrowUp />
          </Box>
        </Flex>

        <Flex direction="column" fontSize="12px" color="rgba(255,255,255,0.3)" letterSpacing="0.05em"
          textTransform="uppercase" fontFamily="'Barlow Condensed', sans-serif" >
            Desarrollo Web
            <Box width="95px" height="1px" color="rgba(255,255,255,0.3)"/>
            <Link 
            href="https://matiasgunsett.netlify.app/sportfolio" 
            isExternal 
            color="#2D5A47" 
            _hover={{ borderColor: '#e8d5a370', color: '#e8d5a380' }}
            transition="color 0.3s"
            >
             <Image src={sportfolioWeb} alt="Sportfolio Web" display="block" width="85px" height="20px" mr="2px" ml="2px" pt="4px" />
            </Link>
        </Flex>
        </Flex>
      </Flex>
    </Box>
  )
}
