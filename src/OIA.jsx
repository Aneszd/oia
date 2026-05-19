import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Music2,
  MapPin,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react'

/* ─── asset imports (Vite resolves & fingerprints these at build time) ─── */
import imgLogo  from './assets/oialogo-removebg-preview.png'
import imgHero  from './assets/o1.png'
import imgCard1 from './assets/card12Img.png'
import imgCard2 from './assets/card3.png'
import imgCard3 from './assets/card11.png'
import imgAbout from './assets/p2.png'
/* ─── brand tokens ─── */
const BLUE = '#1E5B8C'
const CREAM = '#F5EFE6'
const STONE = '#A8A8A8'

/* "Sausage" with Fredoka as the Google Fonts fallback */
const DISPLAY = "'Sausage', 'Fredoka', cursive"
const BODY = "'Poppins', sans-serif"

/* ─── Instagram SVG (not in this lucide version) ─── */
function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

/* ─── scroll-triggered fade-up ─── */
function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 38 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

/* ─── nav config ─── */
const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  {
    label: 'Maps',
    href: 'https://www.google.com/maps/place/Oia_rouiba/@36.7422553,3.2800081,17z/data=!4m14!1m7!3m6!1s0x128e4500776b3bc1:0xe8c8b4246768724b!2sOia_rouiba!8m2!3d36.7422554!4d3.2848736!16s%2Fg%2F11xzbx_ndt!3m5!1s0x128e4500776b3bc1:0xe8c8b4246768724b!8m2!3d36.7422554!4d3.2848736!16s%2Fg%2F11xzbx_ndt?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D',
    external: true,
  },
]

/* ─── menu cards ─── */
const MENU_ITEMS = [
  {
    title: ' Sale Box',
    desc: 'The King of street food in mini version. A unique mix of burgers 🍔, tacos 🌮, hot dogs 🌭, croissants 🥐 and mini-kebda 🍢 in a separate box to share,in oia✨',
    tag: '100% Salty Pleasure',
    img: imgCard1,
  },

  {
    title: 'Sweet Box',
    desc: 'Crepes🥞, waffles🧇 ,Cookie🍪and gourmet pastries to satisfy all your sweet cravings in oia✨.',
    tag: 'The Gourmet Corner',
    img: imgCard2,
  },

  {
    title: 'Mix & Chill Box ',
    desc: "Can’t decide? Get the best of both worlds. A unique mix of your favorite mini-savories🍔 and sweet🥞 desserts in one single box,in oia✨",
    tag: 'The Best of Both Worlds',
    img: imgCard3,
  },
]

/* ══════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════ */
export default function OIA() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div style={{ backgroundColor: CREAM, fontFamily: BODY }}>

      {/* ─────────────────────────── NAVBAR (sticky) */}
      {/*
        sticky top-0 → stays in document flow; at the very top
        the hero is pulled up behind it with -mt-20 so the hero
        image shows through the transparent navbar.
      */}
      <header
        className={`fixed top-0 left-0 w-full z-50 h-20 transition-all duration-300 ${isScrolled ? 'backdrop-blur-sm shadow-sm' : ''
          }`}
        style={{
          backgroundColor: isScrolled ? 'rgba(245,239,230,0.70)' : 'transparent',
          borderBottom: isScrolled ? '1px solid rgba(168,168,168,0.15)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-full flex items-center justify-between">

          {/* Logo */}
          <a href="#" className="flex items-center select-none">
            <img
              src={imgLogo}
              alt="OIA"
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm font-medium transition-colors duration-200"
                  style={{ color: isScrolled ? '#2a2a2a' : '#fff' }}
                >
                  <MapPin size={13} />
                  {link.label}
                </a>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: isScrolled ? '#2a2a2a' : '#fff' }}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="tel:07 97382431"
              className="px-6 py-2.5 text-sm font-medium rounded-full transition-opacity duration-200 hover:opacity-85"
              style={{ backgroundColor: BLUE, color: '#fff' }}
            >
              Contact Us
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 -mr-2 transition-colors duration-200"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            style={{ color: isScrolled ? BLUE : '#fff' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden"
              style={{ backgroundColor: CREAM }}
            >
              <div className="px-6 pt-4 pb-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium"
                      style={{ color: isScrolled ? '#2a2a2a' : '#fff' }}
                      onClick={() => setMobileOpen(false)}
                    >
                      <MapPin size={14} style={{ color: BLUE }} />
                      {link.label}
                    </a>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-sm font-medium"
                      style={{ color: isScrolled ? '#2a2a2a' : '#fff' }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </a>
                  )
                )}
                <a
                  href="tel:07 97382431"
                  className="mt-2 inline-flex justify-center px-6 py-3 text-sm font-semibold rounded-full"
                  style={{ backgroundColor: BLUE, color: '#fff' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ─────────────────────────── HERO */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '100svh' }}
      >
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={imgHero}
            alt="OIA restaurant interior"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(15,25,40,0.48) 0%, rgba(15,25,40,0.28) 50%, rgba(15,25,40,0.58) 100%)',
            }}
          />
        </div>

        {/* Hero content — pt-20 compensates for the navbar overlap */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-20">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-[11px] tracking-[0.38em] uppercase mb-5"
            style={{ color: 'rgba(255,255,255,0.72)', fontFamily: BODY }}
          >
            Mediterranean Gourmet · Santorini Inspired
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 leading-tight"
            style={{
              fontFamily: DISPLAY,
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              color: '#fff',
              fontWeight: 700,
              letterSpacing: '0.01em',
            }}
          >
            Crafted with the Soul<br />
            of the Aegean Sea
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-[15px] font-light mb-10 max-w-md mx-auto"
            style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, fontFamily: BODY }}
          >
            Gourmet Mini Boxes celebrating the flavours of Santorini —{' '}
            burgers, tacos, hotdogs &amp; sweets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#menu"
              className="px-8 py-3.5 text-sm font-medium rounded-full border border-white/55 text-white w-full sm:w-auto text-center transition-all duration-300 hover:bg-white hover:text-gray-900"
            >
              View Menu
            </a>
            <a
              href="tel:07 97382431"
              className="px-8 py-3.5 text-sm font-medium rounded-full text-white w-full sm:w-auto text-center transition-opacity duration-300 hover:opacity-85"
              style={{ backgroundColor: BLUE }}
            >
              Contact Us
            </a>
          </motion.div>
        </div>

        {/* Scroll nudge */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <span
            className="text-[10px] tracking-[0.32em] uppercase"
            style={{ color: 'rgba(255,255,255,0.45)' }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} color="rgba(255,255,255,0.45)" />
          </motion.div>
        </motion.div>
      </section>






      {/* ─────────────────────────── MINI BOX SHOWCASE */}
      <section id="menu" className="py-20 px-6">

        {/* ── "Our Menu" static capsule badge ── */}
        <div className="flex justify-center mb-10">
          <span
            className="inline-flex items-center px-6 py-2 rounded-full text-[10px] font-semibold tracking-[0.28em] uppercase select-none"
            style={{
              backgroundColor: 'rgba(245,239,230,0.94)',
              color: BLUE,
              fontFamily: BODY,
              boxShadow: '0 2px 20px rgba(30,91,140,0.10), 0 0 0 1px rgba(30,91,140,0.08)',
            }}
          >
            Our Menu
          </span>
        </div>

        <div className="max-w-7xl mx-auto">

          <FadeUp className="text-center mb-16">
            <p
              className="text-[11px] tracking-[0.38em] uppercase mb-3"
              style={{ color: STONE, fontFamily: BODY }}
            >

            </p>
            <h2
              style={{
                fontFamily: DISPLAY,
                fontSize: 'clamp(1.9rem, 3.5vw, 2.9rem)',
                color: '#1a1a1a',
                fontWeight: 700,
              }}
            >
              The Signature Mini Boxes
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {MENU_ITEMS.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.12}>
                <article className="group cursor-pointer">

                  {/* Arch card */}
                  <div
                    className="relative mb-6 overflow-hidden"
                    style={{ borderRadius: '9999px 9999px 16px 16px' }}
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    {/* Floating badge */}
                    <div
                      className="absolute top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 whitespace-nowrap rounded-full"
                      style={{
                        backgroundColor: 'rgba(245,239,230,0.93)',
                        color: BLUE,
                        fontFamily: BODY,
                        fontSize: '10px',
                        fontWeight: 500,
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                        boxShadow: '0 2px 12px rgba(0,0,0,0.10)',
                      }}
                    >
                      {item.tag}
                    </div>
                  </div>

                  {/* Card text */}
                  <div className="px-1">
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: DISPLAY,
                        fontSize: '1.15rem',
                        fontWeight: 600,
                        color: '#1a1a1a',
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: STONE, lineHeight: 1.78, fontFamily: BODY }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>

          {/* Check All Menu CTA */}
          <FadeUp className="text-center mt-16" delay={0.08}>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium rounded-full border transition-all duration-300 group"
              style={{ borderColor: BLUE, color: BLUE, fontFamily: BODY }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = BLUE
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = BLUE
              }}
            >
              Check All Menu
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ─────────────────────────── ABOUT US */}

      <section
        id="about"
        className="py-24 px-6"
        style={{ backgroundColor: 'rgba(255,255,255,0.42)' }}
      >
        {/* ── "Our Story" static capsule badge ── */}
        <div className="flex justify-center mb-12">
          <span
            className="inline-flex items-center px-6 py-2 rounded-full text-[10px] font-semibold tracking-[0.28em] uppercase select-none"
            style={{
              backgroundColor: 'rgba(245,239,230,0.94)',
              color: BLUE,
              fontFamily: BODY,
              boxShadow: '0 2px 20px rgba(30,91,140,0.10), 0 0 0 1px rgba(30,91,140,0.08)',
            }}
          >
            Our Story
          </span>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Arch photo */}
          <FadeUp>
            <div
              className="overflow-hidden"
              style={{
                borderRadius: '9999px 9999px 16px 16px',
                aspectRatio: '3/4',
              }}
            >
              <img
                src={imgAbout}
                alt="OIA restaurant ambiance"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </FadeUp>

          {/* Story text */}
          <FadeUp delay={0.15}>
            <p
              className="text-[11px] tracking-[0.38em] uppercase mb-5"
              style={{ color: STONE, fontFamily: BODY }}
            >
              Our Story
            </p>
            <h2
              className="mb-6 leading-snug"
              style={{
                fontFamily: DISPLAY,
                fontSize: 'clamp(1.8rem, 3vw, 2.7rem)',
                color: '#1a1a1a',
                fontWeight: 700,
              }}
            >
              Born from the Blue &amp; White<br />Walls of Santorini
            </h2>
            <div className="w-8 h-px mb-8" style={{ backgroundColor: BLUE }} />
            <p
              className="mb-5 text-[15px]"
              style={{ color: '#4a4a4a', lineHeight: 1.9, fontFamily: BODY }}
            >
              OIA was founded with one simple belief: that great food should feel like a journey.
              Inspired by the sun-washed cliffs and azure domes of Santorini, we distilled the
              warmth of the Mediterranean into something you can hold in your hands — a Mini Box.
            </p>
            <p
              className="mb-10 text-[15px]"
              style={{ color: '#4a4a4a', lineHeight: 1.9, fontFamily: BODY }}
            >
              Each box is carefully curated — from ethically-sourced wagyu and organic produce,
              to house-made sauces that carry the echo of Greek kitchens. We believe minimalism
              is not the absence of flavour, but the purest expression of it.
            </p>
            <a
              href="tel:07 97382431"
              className="inline-flex items-center gap-2 text-sm font-medium group"
              style={{ color: BLUE, fontFamily: BODY }}
            >
              Reach Out to Us
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ─────────────────────────── LOCATION CTA */}
      {/* Keyframes live here so no tailwind.config.js changes are needed */}
      <style>{`
        @keyframes oiaShimmer {
          0%   { transform: translateX(-160%) skewX(-18deg); opacity: 0;   }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translateX(360%)  skewX(-18deg); opacity: 0;   }
        }
        .oia-shimmer {
          animation: oiaShimmer 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: 1.2s;
        }
        @keyframes oiaGlowPulse {
          0%, 100% { box-shadow: 0 4px 24px rgba(30,91,140,0.22); }
          50%       { box-shadow: 0 4px 32px rgba(30,91,140,0.34); }
        }
        .oia-location-btn {
          animation: oiaGlowPulse 3.6s ease-in-out infinite;
          animation-delay: 0.6s;
        }
        .oia-location-btn:hover  { animation-play-state: paused; }
        .oia-location-btn:active { transform: scale(0.98) !important; }
      `}</style>

      <section className="py-20 px-6" style={{ backgroundColor: CREAM }}>
        <FadeUp className="flex justify-center">
          <motion.a
            href="https://www.google.com/maps/place/Oia_rouiba/@36.7422553,3.2800081,17z/data=!4m14!1m7!3m6!1s0x128e4500776b3bc1:0xe8c8b4246768724b!2sOia_rouiba!8m2!3d36.7422554!4d3.2848736!16s%2Fg%2F11xzbx_ndt!3m5!1s0x128e4500776b3bc1:0xe8c8b4246768724b!8m2!3d36.7422554!4d3.2848736!16s%2Fg%2F11xzbx_ndt?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="oia-location-btn relative overflow-hidden inline-flex items-center justify-center gap-3 px-12 py-4 rounded-full"
            style={{
              backgroundColor: BLUE,
              color: CREAM,
              fontFamily: BODY,
              fontSize: '1rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
            /* framer-motion micro-interactions */
            whileHover={{
              scale: 1.03,
              boxShadow: `0 10px 40px rgba(30,91,140,0.38), 0 0 0 1.5px ${STONE}`,
              transition: { type: 'spring', stiffness: 380, damping: 22 },
            }}
            whileTap={{
              scale: 0.97,
              transition: { type: 'spring', stiffness: 500, damping: 28 },
            }}
          >
            {/* Shimmer beam — absolute, skewed light stripe */}
            <span
              className="oia-shimmer pointer-events-none absolute inset-y-0"
              aria-hidden="true"
              style={{
                width: '38%',
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(245,239,230,0.28) 45%, rgba(255,255,255,0.18) 50%, rgba(245,239,230,0.28) 55%, transparent 100%)',
              }}
            />

            {/* Button label — above shimmer */}
            <span className="relative z-10 flex items-center gap-2">
              Our Location
              <span aria-label="pin" style={{ fontSize: '1.1em', lineHeight: 1 }}>📍</span>
            </span>
          </motion.a>
        </FadeUp>
      </section>

      {/* ─────────────────────────── FOOTER */}
      <footer id="footer" className="py-12 px-6" style={{ backgroundColor: CREAM }}>
        <div className="max-w-6xl mx-auto">

          {/* Top row */}
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10 pb-10"
            style={{ borderBottom: '1px solid rgba(168,168,168,0.22)' }}
          >
            {/* Logo */}
            <span
              className="text-xl tracking-[0.38em]"
              style={{ fontFamily: DISPLAY, color: BLUE, fontWeight: 700 }}
            >
              <a href="#" className="flex items-center select-none">
                <img
                  src={imgLogo}
                  alt="OIA"
                  className="h-10 w-auto object-contain"
                />
              </a>
            </span>

            {/* Nav links */}
            <nav className="flex flex-wrap items-center justify-center gap-8">
              {NAV_LINKS.map((link) =>
                link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-wide transition-colors duration-200"
                    style={{ color: STONE, fontFamily: BODY }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = BLUE)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = STONE)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs tracking-wide transition-colors duration-200"
                    style={{ color: STONE, fontFamily: BODY }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = BLUE)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = STONE)}
                  >
                    {link.label}
                  </a>
                )
              )}
            </nav>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {[
                { href: 'https://www.instagram.com/oia_rouiba/', label: 'Instagram', Icon: () => <InstagramIcon size={15} /> },
                { href: 'https://www.tiktok.com/@oia.rouiba?_r=1&_t=ZS-96OUUivUdzE', label: 'TikTok', Icon: () => <Music2 size={15} /> },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200"
                  style={{ borderColor: 'rgba(168,168,168,0.38)', color: STONE }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = BLUE
                    e.currentTarget.style.color = BLUE
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(168,168,168,0.38)'
                    e.currentTarget.style.color = STONE
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs" style={{ color: STONE, fontFamily: BODY }}>
              &copy; {new Date().getFullYear()} OIA Restaurant. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: STONE, fontFamily: BODY }}>
              Mediterranean Gourmet · Santorini Inspired
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
