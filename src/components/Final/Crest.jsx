import { Box, Image } from '@chakra-ui/react'

// Escudo del club o, si no hay imagen, la sigla en un círculo.
export default function Crest({ src, code, size = '34px', ...rest }) {
  if (src) {
    return <Image src={src} alt="" boxSize={size} objectFit="contain" flexShrink={0} loading="lazy" {...rest} />
  }
  return (
    <Box
      as="span"
      aria-hidden="true"
      display="grid"
      placeItems="center"
      boxSize={size}
      flexShrink={0}
      borderRadius="full"
      border="1.5px solid"
      borderColor="brand.gray"
      bg="brand.dark"
      color="brand.bone"
      fontFamily="condensed"
      fontSize="10px"
      fontWeight={700}
      letterSpacing="0.04em"
      {...rest}
    >
      {code}
    </Box>
  )
}
