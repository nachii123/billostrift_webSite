import { ArrowUpRight, Camera, Mail, Share2 } from 'lucide-react'
import { footerLinks } from '../data/site'

export default function Footer() {
  return (
    <footer id="sell" className="luxury-shell section-band pb-10">
      <div className="grid gap-10 border-t border-[rgba(201,169,158,0.22)] pt-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_auto]">
        <div className="max-w-[20rem]">
          <div className="font-display font-semibold text-[1.1rem] tracking-[0.12em] text-[#1c1410]">
            billo&apos;s
          </div>
          <p className="mt-4 text-[0.86rem] leading-[1.88] text-[#8a7a70]">
            Hand-picked Y2K & thrift finds for girls who love nostalgic luxury. Fashion curated with love, always.
          </p>
          {/* Blush accent line */}
          <div className="mt-5 h-px w-10 bg-gradient-to-r from-[#c9a99e] to-transparent" />
        </div>

        <FooterColumn title="Info" links={footerLinks.info} />
        <FooterColumn title="Support" links={footerLinks.support} />

        <div className="flex items-start gap-3 lg:justify-end">
          <SocialButton label="Instagram">
            <Camera size={15} />
          </SocialButton>
          <SocialButton label="Share">
            <Share2 size={15} />
          </SocialButton>
          <SocialButton label="Email">
            <Mail size={15} />
          </SocialButton>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-[rgba(201,169,158,0.18)] pt-5 text-[0.65rem] tracking-[0.22em] text-[#a08878] sm:flex-row sm:items-center sm:justify-between">
        <span>© 2024 Billo&apos;s Thrift · Archival Fashion · Nashik</span>
        <a href="#top" className="inline-flex items-center gap-2 text-[#a08878] transition-colors duration-300 hover:text-[#c9a99e]">
          Back to top
          <ArrowUpRight size={13} />
        </a>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <div className="text-[0.60rem] font-semibold tracking-[0.32em] text-[#c9a99e]">{title}</div>
      <div className="mt-4 grid gap-3">
        {links.map((link) => (
          <a key={link} href="#" className="text-[0.86rem] text-[#8a7a70] transition-colors duration-300 hover:text-[#1c1410]">
            {link}
          </a>
        ))}
      </div>
    </div>
  )
}

function SocialButton({ label, children }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,169,158,0.25)] bg-[#fefcfa] text-[#a08878] shadow-sm transition-all duration-300 hover:scale-110 hover:border-[rgba(201,169,158,0.50)] hover:text-[#c9a99e]"
    >
      {children}
    </a>
  )
}
