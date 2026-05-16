import Navbar from '../components/Navbar'
import HeroSection from '../sections/HeroSection'
import CategoriesSection from '../sections/CategoriesSection'
import CollectionSection from '../sections/CollectionSection'
import BrandStorySection from '../sections/BrandStorySection'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden text-black">
      <Navbar />
      <main className="pb-6">
        <HeroSection />
        <CategoriesSection />
        <CollectionSection />
        <BrandStorySection />
      </main>
      <Footer />
    </div>
  )
}
