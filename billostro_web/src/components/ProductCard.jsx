import { motion } from 'framer-motion'
import FashionArt from './FashionArt'
import { fadeUp } from '../animations/motion'

export default function ProductCard({ title, meta, price, variant, imageSrc }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
      className="group relative flex flex-col overflow-hidden rounded-[22px] border border-[rgba(201,169,158,0.16)] bg-[#fefcfa] shadow-[0_4px_20px_rgba(28,20,16,0.05)] transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(201,169,158,0.22)]"
    >
      {/* Image area */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] m-2.5">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={title}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            style={{ filter: 'saturate(1.22) contrast(1.05) brightness(1.04)' }}
          />
        ) : (
          <FashionArt variant={variant} className="h-full w-full" />
        )}

        {/* Subtle warm bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-[rgba(20,14,10,0.28)] to-transparent pointer-events-none" />

        {/* Wishlist heart — appears on hover */}
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/88 backdrop-blur-sm text-[#c9a99e] text-base shadow-sm opacity-0 transition-all duration-300 group-hover:opacity-100 hover:scale-115 hover:bg-white"
        >
          ♡
        </button>

        {/* Category tag */}
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex rounded-full bg-white/80 backdrop-blur-sm px-2.5 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-[#1c1410]/70">
            Archival
          </span>
        </div>
      </div>

      {/* Product info */}
      <div className="px-4 pt-2.5 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display font-semibold text-[1.08rem] leading-tight tracking-[0.01em] text-[#1c1410]">
              {title}
            </h3>
            <p className="mt-1 text-[0.68rem] tracking-[0.05em] text-[#a08878]">{meta}</p>
          </div>
          <span className="shrink-0 font-display font-semibold text-[1rem] text-[#1c1410]">
            {price}
          </span>
        </div>

        {/* CTA */}
        <button
          type="button"
          className="mt-3.5 w-full rounded-full bg-[#1c1410] py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white transition-all duration-350 hover:bg-[#c9a99e] hover:shadow-[0_8px_24px_rgba(201,169,158,0.42)]"
        >
          Add to Bag
        </button>
      </div>
    </motion.article>
  )
}
