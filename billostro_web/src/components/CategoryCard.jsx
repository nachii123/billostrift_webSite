import { motion } from 'framer-motion'
import FashionArt from './FashionArt'
import { fadeUp } from '../animations/motion'

export default function CategoryCard({ title, label, variant, imageSrc, className = '' }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}
      className={`group relative cursor-pointer overflow-hidden rounded-[24px] panel ${className}`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={label}
          className="absolute inset-0 h-full w-full object-cover object-center image-lift"
          style={{ filter: 'saturate(1.20) contrast(1.05) brightness(1.04)' }}
        />
      ) : (
        <FashionArt variant={variant} className="absolute inset-0 h-full w-full image-lift" />
      )}

      {/* Warm depth gradient — feminine and cinematic */}
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,14,10,0.58)] via-[rgba(20,14,10,0.05)] to-transparent" />
      {/* Subtle warm tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(220,175,158,0.07)] via-transparent to-transparent" />
      {/* Top vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,14,10,0.12)] to-transparent" style={{ height: '30%' }} />

      {/* Hover shimmer */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/7 to-transparent transition-transform duration-900 ease-out group-hover:translate-x-full" />

      {/* Bottom label bar */}
      <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-sm px-4 py-1.5 text-[0.60rem] font-semibold uppercase tracking-[0.22em] text-[#1c1410]/80 shadow-sm">
          {label}
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-[#c9a99e] shadow-sm opacity-0 transition-all duration-350 group-hover:opacity-100 group-hover:scale-110">
          →
        </div>
      </div>
    </motion.article>
  )
}
