import { useEffect, useRef } from 'react'
import { Box, Image } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { finalData, finalSummary } from '../../data/finalData'
import { playerData } from '../../data/playerData'
import useCountdown, { pad2 } from '../../hooks/useCountdown'

gsap.registerPlugin(ScrollTrigger)

// Final · "Entradas" (modelo 02-final/O2 del catálogo, kit oscuro).
// Arriba la foto del festejo a todo el ancho con CLUB VS RIVAL y la cuenta regresiva;
// abajo el camino como entradas de cancha: cada ronda es una entrada usada (sello SUPERADA)
// y la última es la entrada de la final, en crema. Mobile: entradas horizontales apiladas.

const ACC = '#9C755A' // brand.brown
const ACC2 = '#C9A84C' // brand.amber
const LINE = 'rgba(245,240,232,0.12)'
const EASE = 'cubic-bezier(0.23,1,0.32,1)'

function Crest({ src, code, own = false }) {
  const cls = own ? 'cr own' : 'cr'
  return src ? (
    <img className={cls} src={src} alt="" loading="lazy" />
  ) : (
    <span className={`${cls} sig`} aria-hidden="true">{code}</span>
  )
}

function Clock() {
  const c = useCountdown(finalData.final.kickoff)
  const live = c.status === 'live'
  const past = c.status === 'past'
  return (
    <div className={`cd${live ? ' is-live' : ''}`}>
      <div className="hd">
        <span>{past ? 'La final ya se jugó' : 'Faltan'}</span>
        {live && <b>● En juego</b>}
      </div>
      <span className="sr">{live ? 'La final se está jugando ahora' : ''}</span>
      <div className="clock" role="timer" aria-live="off">
        <div><b>{c.days}</b><small>{c.days === 1 ? 'Día' : 'Días'}</small></div>
        <div><b>{pad2(c.hours)}</b><small>Horas</small></div>
        <div><b>{pad2(c.minutes)}</b><small>Min</small></div>
        <div><b>{pad2(c.seconds)}</b><small>Seg</small></div>
      </div>
    </div>
  )
}

export default function FinalSection() {
  const ref = useRef(null)
  const { final, path, photo } = finalData
  const club = finalData.club
  const own = playerData.logoCurrentClub

  // Una sola animación: las entradas se reparten una tras otra al aparecer.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tickets = el.querySelectorAll('.tk')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from(tickets, {
        opacity: 0,
        y: 40,
        rotate: -3,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.07,
        clearProps: 'transform,opacity', // deja libre el hover (translateY) al terminar
        scrollTrigger: { trigger: el.querySelector('.row'), start: 'top 85%', once: true },
      })
    }, el)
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
      overflow="clip"
      sx={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 140px)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, #000 140px)',
        fontFamily: `'Barlow Condensed', sans-serif`,
        color: 'brand.bone',
        '.k': { fontSize: '12px', fontWeight: 700, letterSpacing: '.28em', textTransform: 'uppercase', color: ACC2 },
        '.band': { position: 'relative', minH: '640px', display: 'flex', alignItems: 'flex-end', gap: '28px', px: { base: '20px', md: 12, lg: 20 }, pb: '64px', pt: '160px', overflow: 'hidden' },
        '.band > img': { position: 'absolute', inset: 0, w: '100%', h: '100%', objectFit: 'cover', objectPosition: photo.pos, filter: 'saturate(.85) brightness(.8)' },
        '.band:after': { content: '""', position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#080c12f2 0%,#080c12b3 38%,transparent 70%),linear-gradient(0deg,#080C12 0%,transparent 40%)' },
        '.band > *': { position: 'relative', zIndex: 1 },
        '.txt': { flex: 1, minW: 0 },
        'h2': { fontFamily: `'Bebas Neue', sans-serif`, fontWeight: 400, fontSize: 'clamp(70px,8.6vw,140px)', lineHeight: 0.84, letterSpacing: '.02em', mt: '12px', textTransform: 'uppercase' },
        'h2 span': { display: 'block', color: 'transparent', WebkitTextStroke: `1.5px ${ACC2}` },
        '.when': { mt: '22px', fontSize: '15px', fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase' },
        '.when b': { color: ACC2, fontWeight: 600 },
        '.cd': { w: '360px', flex: 'none', border: `1px solid ${LINE}`, borderRadius: '6px', bg: '#080c12b3', backdropFilter: 'blur(14px)', p: '20px 22px' },
        '.cd .hd': { display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'brand.gray' },
        '.cd .hd b': { color: '#ff5a4f' },
        '.sr': { position: 'absolute', w: '1px', h: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' },
        '.clock': { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', mt: '14px' },
        '.clock div': { textAlign: 'center' },
        '.clock div + div': { borderLeft: `1px solid ${LINE}` },
        '.clock b': { display: 'block', fontFamily: `'Bebas Neue', sans-serif`, fontWeight: 400, fontSize: '50px', lineHeight: 0.9, fontVariantNumeric: 'tabular-nums' },
        '.clock small': { fontSize: '11px', fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'brand.gray' },
        '.is-live .clock b': { opacity: 0.35 },
        '.road': { px: { base: '20px', md: 12, lg: 20 }, pt: '30px', pb: { base: 16, md: 24 } },
        '.hd2': { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', mb: '30px' },
        'h3': { fontFamily: `'Bebas Neue', sans-serif`, fontWeight: 400, fontSize: 'clamp(40px,4vw,60px)', lineHeight: 0.9, letterSpacing: '.02em', textTransform: 'uppercase' },
        '.hd2 p': { fontFamily: `'Barlow', sans-serif`, color: 'brand.gray', fontSize: '15px', maxW: '40ch', textAlign: 'right', lineHeight: 1.5 },
        '.hd2 p b': { color: 'brand.bone', fontWeight: 500 },
        '.row': { display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr)) minmax(0,1.25fr)', gap: '14px', alignItems: 'end' },
        // Entrada: cuerpo + talón separados por una línea punteada con dos muescas
        '.tk': {
          '--cut': 'calc(100% - 74px)', position: 'relative', display: 'flex', flexDirection: 'column', borderRadius: '8px', bg: '#121822', border: `1px solid ${LINE}`,
          WebkitMask: 'radial-gradient(circle 9px at 0 var(--cut),#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 9px at 100% var(--cut),#0000 98%,#000) right/51% 100% no-repeat',
          mask: 'radial-gradient(circle 9px at 0 var(--cut),#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 9px at 100% var(--cut),#0000 98%,#000) right/51% 100% no-repeat',
        },
        '.tk .bd': { p: '16px 16px 14px', flex: 1 },
        '.tk small': { fontSize: '11px', fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'brand.gray' },
        '.tk .rd': { fontFamily: `'Bebas Neue', sans-serif`, fontSize: '30px', lineHeight: 1, mt: '4px', textTransform: 'uppercase' },
        '.tk .tm': { display: 'flex', alignItems: 'center', gap: '8px', mt: '18px' },
        '.tk .tm i': { fontStyle: 'normal', fontSize: '11px', fontWeight: 600, color: 'brand.gray' },
        '.cr': { display: 'block', w: '34px', h: '34px', objectFit: 'contain', flex: 'none' },
        '.sig': { display: 'grid', placeItems: 'center', borderRadius: '50%', border: '1.5px solid #8A8F9E', fontSize: '10px', fontWeight: 700, letterSpacing: '.04em', color: 'brand.bone', bg: '#080c12' },
        '.tk .nm': { fontSize: '14px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', mt: '10px', lineHeight: 1.15, minH: '32px' },
        '.tk .sc': { fontFamily: `'Bebas Neue', sans-serif`, fontSize: '54px', lineHeight: 0.9, color: ACC2, mt: '12px', fontVariantNumeric: 'tabular-nums' },
        '.tk .sc em': { display: 'block', fontStyle: 'normal', fontSize: '16px', letterSpacing: '.08em', color: ACC, mt: '2px', minH: '16px' },
        '.tk .stub': { h: '74px', borderTop: '1px dashed rgba(245,240,232,.2)', p: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '3px' },
        '.tk .stub span': { fontSize: '12px', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'brand.gray', lineHeight: 1.25 },
        '.tk .stamp': { position: 'absolute', right: '10px', top: '46%', transform: 'rotate(-14deg)', border: `2px solid ${ACC}`, color: ACC, borderRadius: '4px', p: '3px 8px', fontSize: '12px', fontWeight: 700, letterSpacing: '.2em', opacity: 0.85 },
        '.tk.fn': { '--cut': 'calc(100% - 92px)', bg: 'brand.bone', color: '#14110d', borderColor: 'transparent' },
        '.tk.fn:before': { content: '""', position: 'absolute', inset: '0 0 auto', h: '6px', background: `linear-gradient(90deg,${ACC},${ACC2})`, borderRadius: '8px 8px 0 0' },
        '.tk.fn small, .tk.fn .tm i': { color: '#6b6256' },
        '.tk.fn .rd': { fontSize: '46px', color: '#14110d' },
        '.tk.fn .sc': { color: ACC, fontSize: '40px' },
        '.tk.fn .stub': { h: '92px', borderColor: 'rgba(20,17,13,.2)' },
        '.tk.fn .stub span': { color: '#4a3a2c' },
        '.tk.fn .stub b': { fontFamily: `'Bebas Neue', sans-serif`, fontWeight: 400, fontSize: '26px', lineHeight: 1, textTransform: 'uppercase' },
        '@media (hover: hover) and (pointer: fine)': {
          '.tk': { transition: `transform .35s ${EASE}` },
          '.tk:hover': { transform: 'translateY(-6px)' },
        },
        '@media (max-width: 1100px)': {
          '.row': { gridTemplateColumns: 'repeat(3,minmax(0,1fr))' },
          '.band': { flexDirection: 'column', alignItems: 'flex-start' },
          '.txt': { flex: 'none' },
        },
        '@media (max-width: 820px)': {
          '.band': { minH: '640px', pb: '40px', justifyContent: 'flex-end' },
          '.band > img': { objectPosition: photo.posMobile },
          '.band:after': { background: 'linear-gradient(0deg,#080C12 6%,#080c12eb 52%,#080c1240 78%,transparent)' },
          'h2': { fontSize: '72px' },
          '.cd': { w: '100%', p: '16px' },
          '.clock b': { fontSize: '42px' },
          '.road': { pt: '20px' },
          '.hd2': { flexDirection: 'column', alignItems: 'flex-start' },
          '.hd2 p': { textAlign: 'left' },
          '.row': { gridTemplateColumns: '1fr', gap: '10px' },
          // Entrada horizontal: el talón pasa a la derecha
          '.tk': {
            flexDirection: 'row',
            WebkitMask: 'radial-gradient(circle 9px at calc(100% - 96px) 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at calc(100% - 96px) 100%,#0000 98%,#000) bottom/100% 51% no-repeat',
            mask: 'radial-gradient(circle 9px at calc(100% - 96px) 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at calc(100% - 96px) 100%,#0000 98%,#000) bottom/100% 51% no-repeat',
          },
          '.tk .bd': { display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0 12px', alignItems: 'center', p: '14px' },
          '.tk .bd > small': { gridColumn: '1 / -1' },
          '.tk .rd': { display: 'none' },
          '.tk .tm': { m: '6px 0 0', gridRow: '2 / 4' },
          '.tk .tm .cr': { w: '38px', h: '38px' },
          '.tk .tm i, .tk .tm .own': { display: 'none' },
          '.tk .nm': { m: '6px 0 0', minH: 0 },
          '.tk .sc': { m: 0, fontSize: '32px', display: 'flex', alignItems: 'baseline', gap: '8px' },
          '.tk .sc em': { display: 'inline', fontSize: '13px', minH: 0 },
          '.tk .stub': { w: '96px', h: 'auto', flex: 'none', borderTop: 0, borderLeft: '1px dashed rgba(245,240,232,.2)', p: '10px 12px', justifyContent: 'flex-start' },
          '.tk .stub span': { display: 'none' },
          '.tk .stub small': { lineHeight: 1.3 },
          '.tk .stamp': { right: '14px', top: 'auto', bottom: '12px', fontSize: '10px', p: '2px 6px' },
          '.tk.fn': {
            WebkitMask: 'radial-gradient(circle 9px at calc(100% - 110px) 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at calc(100% - 110px) 100%,#0000 98%,#000) bottom/100% 51% no-repeat',
            mask: 'radial-gradient(circle 9px at calc(100% - 110px) 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at calc(100% - 110px) 100%,#0000 98%,#000) bottom/100% 51% no-repeat',
          },
          '.tk.fn .rd': { display: 'block', fontSize: '40px', gridColumn: '1 / -1' },
          '.tk.fn .sc': { display: 'none' },
          '.tk.fn .tm': { gridRow: 'auto' },
          '.tk.fn .stub': { w: '110px', borderLeftColor: 'rgba(20,17,13,.2)' },
          '.tk.fn .stub b': { fontSize: '20px' },
          '.tk.fn .stub span': { display: 'block', fontSize: '10px' },
        },
      }}
    >
      <div className="band">
        <Image src={photo.src} alt={photo.alt} loading="lazy" />
        <div className="txt">
          <div className="k">{finalData.kicker} · Final</div>
          <h2 id="final-title">
            {club}
            <span>vs {final.rival.short}</span>
          </h2>
          <p className="when">
            <b>{final.date} · {final.time} h</b> · {final.venue}, {final.city}
          </p>
        </div>
        <Clock />
      </div>

      <div className="road">
        <div className="hd2">
          <div>
            <div className="k">{finalData.kicker}</div>
            <h3>{finalData.title}</h3>
          </div>
          <p>
            <b>{finalData.claim}</b> {finalSummary.played} series sin perder, {finalSummary.pens} por penales.
          </p>
        </div>

        <div className="row">
          {path.map((m) => (
            <article
              key={m.round}
              className="tk"
              aria-label={`${m.roundLong}: ${club} ${m.gf}, ${m.rival} ${m.ga}${m.pen ? `, penales ${m.pen}` : ''}`}
            >
              <div className="bd">
                <small>{m.date}</small>
                <div className="rd">{m.round}</div>
                <div className="tm">
                  <Crest src={own} code="PLA" own />
                  <i>vs</i>
                  <Crest src={m.crest} code={m.code} />
                </div>
                <div className="nm">{m.rival}</div>
                <div className="sc">
                  {m.gf}-{m.ga}
                  <em>{m.pen ? `pen. ${m.pen}` : ''}</em>
                </div>
              </div>
              <div className="stub">
                <small>{m.roundLong}</small>
                <span>{m.player || m.venue}</span>
              </div>
              <span className="stamp" aria-hidden="true">SUPERADA</span>
            </article>
          ))}

          <article className="tk fn" aria-label={`Final: ${club} contra ${final.rival.name}, ${final.date} a las ${final.time}`}>
            <div className="bd">
              <small>{final.dateShort} · {final.time} h</small>
              <div className="rd">Final</div>
              <div className="tm">
                <Crest src={own} code="PLA" own />
                <i>vs</i>
                <Crest src={final.rival.crest} code={final.rival.code} />
              </div>
              <div className="nm">{final.rival.name}</div>
              <div className="sc">{finalData.competition}</div>
            </div>
            <div className="stub">
              <b>Entrada a la historia</b>
              <span>{final.venue}</span>
            </div>
          </article>
        </div>
      </div>
    </Box>
  )
}
