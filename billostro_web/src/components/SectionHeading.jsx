import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { fadeUp } from '../animations/motion'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  actionHref = '#',
  align = 'left',
}) {
  const centered = align === 'center'

  return (
    <motion.div
      className={`flex flex-col gap-3 ${centered ? 'items-center text-center' : ''}`}
      variants={fadeUp}
    >
      {eyebrow ? (
        <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-gradient-to-r from-[#c9a99e]/60 to-[#c9a99e]" />
          <span className="text-[0.60rem] font-medium tracking-[0.36em] text-[#a08878]">
            {eyebrow}
          </span>
        </div>
      ) : null}
      <div
        className={`flex w-full items-end justify-between gap-4 ${centered ? 'flex-col' : 'flex-col md:flex-row'}`}
      >
        <div className={`${centered ? 'max-w-[720px]' : 'max-w-[760px]'}`}>
          <h2 className="font-display font-semibold text-[2.1rem] leading-[1.02] tracking-[-0.01em] text-[#1c1410] sm:text-[2.6rem] lg:text-[3.3rem]">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-4 max-w-[34rem] text-[0.86rem] leading-[1.88] text-[#8a7a70]">
              {subtitle}
            </p>
          ) : null}
        </div>
        {action ? (
          <a
            href={actionHref}
            className="group inline-flex items-center gap-2 self-start text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#a08878] transition-colors duration-300 hover:text-[#c9a99e]"
          >
            <span>{action}</span>
            <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : null}
      </div>
    </motion.div>
  )
}
