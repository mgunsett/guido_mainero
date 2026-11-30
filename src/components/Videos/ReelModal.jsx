import { useState } from 'react'
import { Box, Flex, Image, Modal, ModalOverlay, ModalContent, ModalCloseButton, Spinner, Text } from '@chakra-ui/react'
import { FaInstagram } from 'react-icons/fa6'

// Modal de previsualización de un reel: carga el embed oficial de Instagram
// (instagram.com/p/<id>/embed). Si la URL no apunta a un posteo (p. ej. el perfil),
// muestra la portada con un botón para abrirlo en Instagram.

const embedUrl = (url = '') => {
  const id = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/)?.[1]
  return id ? `https://www.instagram.com/p/${id}/embed/` : null
}

export function ReelModal({ reel, onClose }) {
  const [loaded, setLoaded] = useState(false)
  const src = reel ? embedUrl(reel.url) : null

  return (
    <Modal isOpen={Boolean(reel)} onClose={onClose} isCentered size="md" motionPreset="scale" onCloseComplete={() => setLoaded(false)}>
      <ModalOverlay bg="rgba(8,12,18,.85)" backdropFilter="blur(6px)" />
      <ModalContent
        bg="#0F141C"
        border="1px solid rgba(245,240,232,.12)"
        borderRadius="14px"
        overflow="hidden"
        mx={4}
        maxW="420px"
        aria-label={reel ? `Reel: ${reel.title}` : undefined}
      >
        <ModalCloseButton
          zIndex={2}
          top={2}
          right={2}
          borderRadius="full"
          bg="rgba(8,12,18,.75)"
          color="brand.bone"
          _hover={{ bg: 'brand.brown' }}
        />
        {reel && src && (
          <Box position="relative" h="min(82vh, 720px)" bg="white">
            {!loaded && (
              <Flex position="absolute" inset={0} align="center" justify="center" bg="#0F141C">
                <Spinner color="brand.amber" thickness="3px" />
              </Flex>
            )}
            <Box
              as="iframe"
              src={src}
              title={`Reel de Instagram: ${reel.title}`}
              w="100%"
              h="100%"
              border={0}
              allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
              allowFullScreen
              onLoad={() => setLoaded(true)}
            />
          </Box>
        )}
        {reel && !src && (
          <Box>
            <Image src={reel.cover} alt="" w="100%" objectFit="cover" objectPosition={reel.pos} sx={{ aspectRatio: '4 / 5' }} />
            <Flex direction="column" align="center" gap={3} p={5} textAlign="center">
              <Text fontFamily="heading" fontSize="2xl" color="brand.bone" lineHeight={1}>
                {reel.title}
              </Text>
              <Flex
                as="a"
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                align="center"
                gap={2}
                h="42px"
                px="18px"
                borderRadius="full"
                border="1px solid rgba(245,240,232,.2)"
                fontFamily="condensed"
                fontWeight={700}
                fontSize="13px"
                letterSpacing="0.14em"
                textTransform="uppercase"
                color="brand.bone"
                _hover={{ bg: 'brand.brown', borderColor: 'brand.brown' }}
              >
                <Box as={FaInstagram} />
                Ver en Instagram
              </Flex>
            </Flex>
          </Box>
        )}
      </ModalContent>
    </Modal>
  )
}
