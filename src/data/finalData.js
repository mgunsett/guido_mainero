// Final de la Copa Argentina 2026 (sección "Camino a la final", diseño Entradas).
// Datos verificados en Canal 26, ESPN y Diario UNO. Si Guido aporta un gol o una asistencia,
// cargarlo en `player` de esa ronda y se muestra en lugar de `note`.
// Escudo vacío (`crest: null`) = se muestra la sigla en un círculo.
import escudoInstituto from '../assets/escudos/escudo_instituto.webp'
import escudoArgentinoMM from '../assets/escudos/escudo_argentino_mm.webp'
import escudoSanMartinSJ from '../assets/escudos/escudo_sanmartin_sj.webp'
import escudoEstudiantes from '../assets/escudos/escudo_estudiantes.webp'
import escudoAtleticoTucuman from '../assets/escudos/escudo_atletico_tucuman.webp'
import escudoBoca from '../assets/escudos/escudo_boca.webp'
import festejo from '../assets/gallery-torneos/Copa Argentina/4T0S - PLATENSE vs Estudiantes - Copa Argentina 1-10-26-192.webp'

export const finalData = {
  club: 'Platense',
  competition: 'Copa Argentina',
  edition: '2026',
  kicker: 'Copa Argentina 2026',
  title: 'Camino a la final',
  claim: 'Primera final de Copa Argentina en la historia del Calamar.',
  final: {
    kickoff: '2026-12-02T20:00:00-03:00',
    date: 'Miércoles 2 de diciembre',
    dateShort: '2 DIC',
    time: '20:00',
    venue: 'Estadio Único Madre de Ciudades',
    city: 'Santiago del Estero',
    rival: { name: 'Boca Juniors', short: 'Boca', code: 'BOC', crest: escudoBoca },
  },
  photo: {
    src: festejo,
    alt: 'Guido Mainero festeja con los puños en alto tras el triunfo ante Estudiantes en la Copa Argentina',
    pos: '30% 35%',
    posMobile: '30% 20%',
  },
  path: [
    { round: '32avos', roundLong: '32avos de final', date: '4 FEB', rival: 'Argentino de Monte Maíz', code: 'AMM', crest: escudoArgentinoMM, gf: 1, ga: 0, pen: '', venue: 'Estadio Ciudad de Caseros', note: 'Cabezazo de Víctor Cuesta en el minuto 90.', player: '' },
    { round: '16avos', roundLong: '16avos de final', date: '13 MAY', rival: 'San Martín de San Juan', code: 'SMS', crest: escudoSanMartinSJ, gf: 0, ga: 0, pen: '4-3', venue: 'Estadio Alfredo Beranger', note: 'Cero a cero y pase por penales.', player: '' },
    { round: 'Octavos', roundLong: 'Octavos de final', date: '27 AGO', rival: 'Instituto', code: 'INS', crest: escudoInstituto, gf: 1, ga: 1, pen: '3-1', venue: 'Coloso Marcelo Bielsa', note: 'Contra el club de su debut, otra vez por penales.', player: '' },
    { round: 'Cuartos', roundLong: 'Cuartos de final', date: '1 OCT', rival: 'Estudiantes de La Plata', code: 'EST', crest: escudoEstudiantes, gf: 1, ga: 0, pen: '', venue: 'Estadio Norberto Tomaghello', note: 'Gol de cabeza de Gonzalo Lencina en el segundo tiempo.', player: '' },
    { round: 'Semifinal', roundLong: 'Semifinal', date: '28 OCT', rival: 'Atlético Tucumán', code: 'ATU', crest: escudoAtleticoTucuman, gf: 1, ga: 1, pen: '5-4', venue: 'Estadio Padre Martearena', note: 'Tercera definición por penales de la copa.', player: '' },
  ],
}

// Resumen calculado del camino ("5 series sin perder, 3 por penales")
export const finalSummary = (() => {
  const p = finalData.path
  return { played: p.length, pens: p.filter((m) => m.pen).length }
})()
