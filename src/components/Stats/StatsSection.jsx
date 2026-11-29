import { Box, Text, Image } from '@chakra-ui/react'

import { playerData } from '../../data/playerData'
import useSeasonStats from '../../hooks/useSeasonStats'
import { seasonTiles, seasonTitle } from '../../lib/seasonTiles'
import SectionHeading from '../UI/SectionHeading'
import StatsGrid from './StatsGrid'
import ClubsRecorrido from './ClubsRecorrido'


export function StatsSection() {
  // Temporada en curso desde API-Football; sin datos, los valores fijos.
  const season = useSeasonStats()
  const seasonItems = season ? seasonTiles(season) : playerData.seasonStats

  return (
    <Box
      as="section"
      id="stats"
      position="relative"
      zIndex={20}
      bg="#0A0E16"
      px={{ base: 6, md: 12, lg: 20 }}
      pt={{ base: 24, md: 36 }}
      pb={{ base: 16, md: 24 }}
      sx={{
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 140px)',
        maskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 140px)',
      }}
    >
      <Box className="deco-grid" opacity={0.6} />
       {/* imagen de fondo tenue, anclada a la derecha */}
            <Image
              src={playerData.imageContact}
              alt=""
              aria-hidden="true"
              position="absolute"
              top="0"
              right="0"
              h="100%"
              w={{ base: '60%', md: '50%', lg: '56%' }}
              objectFit="cover"
              objectPosition="top center"
              opacity={{ base: 0.09, md: 0.1 }}
              pointerEvents="none"
              zIndex={0}
              style={{
                WebkitMaskImage:
                  'linear-gradient(to left, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)',
                maskImage:
                  'linear-gradient(to left, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)',
              }}
            />
      <Box position="relative" zIndex={1}>
        <SectionHeading eyebrow="Ficha Técnica" title="ESTADIS" accent="TICAS" />

        <Text
          fontFamily="condensed"
          fontSize="11px"
          letterSpacing="0.28em"
          textTransform="uppercase"
          color="whiteAlpha.600"
          mb={5}
        >
          {seasonTitle(season, "Temporada '25 / '26")}
        </Text>
        <StatsGrid tiles={seasonItems} />

        <ClubsRecorrido />
      </Box>
    </Box>
  )
}

export default StatsSection
