import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import CategoryCard from '../components/CategoryCard'
import { categories } from '../data/site'
import { staggerContainer } from '../animations/motion'

export default function CategoriesSection() {
  return (
    <section id="archives" className="luxury-shell section-band">
      <SectionHeading
        eyebrow="Browse by Style"
        title="Shop Categories"
        subtitle="Explore our curated selection of Y2K, vintage, and archival fashion finds."
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.18 }}
        className="mt-10 grid gap-4 lg:grid-cols-[1.25fr_0.9fr]"
      >
        <CategoryCard {...categories[0]} className="lg:row-span-2 min-h-[520px] lg:min-h-[724px]" />
        <div className="grid gap-4">
          <CategoryCard {...categories[1]} className="min-h-[280px] lg:min-h-[350px]" />
          <CategoryCard {...categories[2]} className="min-h-[280px] lg:min-h-[350px]" />
        </div>
      </motion.div>
    </section>
  )
}
