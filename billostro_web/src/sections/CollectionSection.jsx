import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import { products } from '../data/site'
import { staggerContainer } from '../animations/motion'

export default function CollectionSection() {
  return (
    <section id="shop" className="luxury-shell section-band">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Curated For You"
          title="Latest Drops"
          subtitle="Hand-picked archival finds — each piece with a story worth wearing."
        />
        <a
          href="#collection"
          className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#a08878] transition-colors duration-300 hover:text-[#c9a99e] md:inline-flex"
        >
          View all →
        </a>
      </div>

      <motion.div
        id="collection"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
      >
        {products.map((product) => (
          <ProductCard key={product.title} {...product} />
        ))}
      </motion.div>

      <div className="mt-6 flex justify-end md:hidden">
        <a
          href="#collection"
          className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#a08878] transition-colors duration-300 hover:text-[#c9a99e]"
        >
          View all →
        </a>
      </div>
    </section>
  )
}
