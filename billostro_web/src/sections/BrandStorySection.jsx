import { motion } from 'framer-motion'
import { fadeScale, fadeUp, staggerContainer } from '../animations/motion'
import { assets, stats } from '../data/site'

export default function BrandStorySection() {
  return (
    <section id="editorial" className="luxury-shell section-band">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.16 }}
        className="grid items-center gap-10 lg:grid-cols-[1fr_0.92fr]"
      >
        {/* Text side */}
        <div className="max-w-[42rem]">
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#c9a99e]/60 to-[#c9a99e]" />
            <p className="text-[0.60rem] font-medium tracking-[0.38em] text-[#a08878]">
              Our Ethos
            </p>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-4 max-w-[14ch] font-display font-semibold text-[2.3rem] leading-[1.0] text-[#1c1410] sm:text-[3rem] lg:text-[3.8rem]"
          >
            Giving Archive
            <br />
            <span className="text-[#c9a99e]">A New Life.</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-6 max-w-[34rem] text-[0.88rem] leading-[1.90] text-[#8a7a70]">
            Billo&apos;s was born from a love for the unconventional. We travel to find pieces that
            tell a story — pieces that define an era but remain timeless. In an age of fast fashion,
            we choose the archival, the intentional, and the beautiful.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-semibold text-[1.6rem] leading-none tracking-[-0.01em] text-[#1c1410]">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[0.60rem] font-medium tracking-[0.24em] text-[#a08878]">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="#shop"
            className="group/link mt-8 inline-flex items-center gap-2.5 text-[0.70rem] font-semibold uppercase tracking-[0.26em] text-[#1c1410]/65 transition-colors duration-300 hover:text-[#c9a99e]"
          >
            Read our story
            <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
          </motion.a>
        </div>

        {/* Image side */}
        <motion.div variants={fadeScale} className="relative mx-auto w-full max-w-[460px]">
          {/* Floating badge */}
          <div className="absolute -right-2 top-6 z-20">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#c9a99e] text-center text-[0.56rem] font-semibold uppercase tracking-[0.20em] text-white shadow-[0_16px_40px_rgba(201,169,158,0.45)]"
            >
              Est. 2024
              <br />
              Nashik
            </motion.div>
          </div>

          {/* Circle image */}
          <div className="mx-auto aspect-square w-full overflow-hidden rounded-full border border-[rgba(201,169,158,0.22)] bg-[#f0e4de] p-4 shadow-[0_24px_64px_rgba(28,20,16,0.10)]">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <img
                src={assets.story}
                alt="Fashion editorial — Billo's Thrift story"
                className="h-full w-full object-cover object-center"
                style={{ filter: 'saturate(1.22) contrast(1.05) brightness(1.06)' }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(255,248,244,0.10),transparent_44%),linear-gradient(180deg,rgba(28,20,16,0.02),rgba(28,20,16,0.12))]" />
            </div>
          </div>

          {/* Decorative blush ring */}
          <div
            className="absolute inset-0 rounded-full border border-[rgba(201,169,158,0.18)] scale-[1.06] pointer-events-none"
            style={{ margin: '16px' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
