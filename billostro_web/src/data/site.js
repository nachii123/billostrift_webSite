import fashion1 from '../assets/fashions/fashion1.avif'
import fashion2 from '../assets/fashions/fashion2.avif'
import fashion3 from '../assets/fashions/fashion3.avif'
import fashion4 from '../assets/fashions/fashion4.avif'
import fashion5 from '../assets/fashions/fashion5.avif'
import fashionBanner from '../assets/fashions/fashionBanner.avif'
import fashionCategory1 from '../assets/fashions/fashionCategory1.avif'
import fashionCategory2 from '../assets/fashions/fashionCategory2.avif'
import fashionCategory3 from '../assets/fashions/fashionCategory3.avif'

export const navItems = ['Shop', 'Archives', 'Editorial', 'Sell']

export const categories = [
  {
    // title: 'Dresses',
    label: 'Dresses',
    variant: 'dress',
    imageSrc: fashionCategory1,
    cardClass: 'lg:row-span-2 min-h-[520px] lg:min-h-[680px]',
  },
  {
    // title: 'Tops',
    label: 'Tops',
    variant: 'top',
    imageSrc: fashionCategory2,
    cardClass: 'min-h-[260px] lg:min-h-[320px]',
  },
  {
    title: 'Y2K Fits',
    label: 'Y2K Fits',
    variant: 'model',
    imageSrc: fashionCategory3,
    cardClass: 'min-h-[260px] lg:min-h-[320px]',
  },
]

export const products = [
  {
    title: 'Red Utility Jumpsuit',
  meta: 'High-neck belted fit',
    price: '₹12,500',
    variant: 'blazer',
    imageSrc: fashion1,
  },
  {
    title: 'Cable knit oversized sweater ',
    meta: 'Blue skinny jeans',
    price: '₹18,200',
    variant: 'drape',
    imageSrc: fashion2,
  },
  {
    title: 'MARGIELA TABIS',
    meta: 'Black leather',
    price: '₹45,000',
    variant: 'tabi',
    imageSrc: fashion3,
  },
  {
    title: 'PRADA SPORT PUFFER',
    meta: 'Nylon shell',
    price: '₹22,000',
    variant: 'puffer',
    imageSrc: fashion4,
  },
]

export const footerLinks = {
  info: ['About Us', 'Sustainability', 'Privacy'],
  support: ['Shipping', 'Returns'],
}

export const stats = [
  { value: '500+', label: 'ARCHIVAL DROPS' },
  { value: '12', label: 'GLOBAL CITIES' },
]

export const assets = {
  hero: fashionBanner,
  story: fashion5,
}
