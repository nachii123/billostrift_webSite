import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { fadeScale, fadeUp, lineReveal, staggerContainer } from '../animations/motion'
import { assets } from '../data/site'

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 44])

  return (
    <section ref={ref} id="top" className="luxury-shell section-band pt-32 sm:pt-36 lg:pt-40">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-[1120px]"
      >
        {/* Soft feminine eyebrow */}
        <motion.div variants={lineReveal} className="flex items-center justify-center gap-4">
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#c9a99e]/60" />
          <p className="text-[0.60rem] font-medium tracking-[0.42em] text-[#a08878]">
            est. 2024 · nashik
          </p>
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#c9a99e]/60" />
        </motion.div>

        {/* Elegant serif heading — Cormorant Garamond brings luxury editorial feel */}
        <motion.h1
          variants={fadeUp}
          className="mt-5 text-center font-display font-semibold text-[3.4rem] leading-[0.97] tracking-[-0.01em] text-[#1c1410] sm:text-[5rem] lg:text-[7rem]"
        >
          Nashik&apos;s First <span className="text-[#c9a99e]">Y2K</span> Thrift
          <br />
          
        </motion.h1>

        {/* Sub-tagline */}
        <motion.p
          variants={fadeUp}
          className="mt-4 text-center text-[0.75rem] font-medium tracking-[0.20em] text-[#a08878]/80 sm:text-[0.80rem]"
        >
          Thrift. Style. Repeat.
        </motion.p>

        {/* Premium banner */}
        <motion.div
          variants={fadeScale}
          className="group relative mt-8 overflow-hidden rounded-[24px]"
          style={{
            boxShadow:
              '0 30px 80px rgba(28,20,16,0.13), 0 8px 24px rgba(201,169,158,0.12)',
          }}
        >
          {/* Parallax image */}
          <motion.div style={{ y: imageY }}>
            <img
              src={assets.hero}
              alt="Premium Y2K thrift fashion — Billo's Nashik"
              className="block w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.020]"
              style={{ filter: 'saturate(1.28) contrast(1.06) brightness(1.06)' }}
            />
          </motion.div>

          {/* Cinematic overlay stack */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_48%,rgba(28,20,16,0.24)_100%)]" />
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-2/5 bg-gradient-to-t from-[rgba(28,20,16,0.40)] to-transparent" />
          <div className="pointer-events-none absolute top-0 inset-x-0 h-1/5 bg-gradient-to-b from-[rgba(28,20,16,0.10)] to-transparent" />
          {/* Warm blush tint — the feminine touch */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[rgba(220,175,158,0.09)] via-transparent to-[rgba(180,128,112,0.06)]" />
          {/* Specular highlight */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_28%_at_10%_5%,rgba(255,248,244,0.13),transparent)]" />
          {/* Inset glass ring */}
          <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/20" />
          {/* Hover shimmer sweep */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/8 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />
        </motion.div>

        {/* Copy lockup */}
        <div className="copy-lockup mt-8 items-center">
          <motion.p
            variants={fadeUp}
            className="max-w-[26rem] text-[0.88rem] leading-[1.85] text-[#8a7a70]"
          >
            Curating the rarest archival pieces — bridging nostalgic Y2K culture with modern luxury, one thrift find at a time.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="#collection"
            className="group/btn relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#1c1410] px-9 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white shadow-[0_12px_36px_rgba(28,20,16,0.24)] transition-all duration-500 hover:scale-[1.04] hover:shadow-[0_18px_48px_rgba(201,169,158,0.38)]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/14 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
            <span className="relative z-10">Explore Collection</span>
            <span className="relative z-10 text-[#c9a99e] transition-transform duration-300 group-hover/btn:translate-x-0.5">→</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
