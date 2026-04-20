import { createClient } from '@/lib/supabase-server'
import Navbar from '@/components/public/Navbar'
import HeroSection from '@/components/public/HeroSection'
import ProductsSection from '@/components/public/ProductsSection'
import ContactSection from '@/components/public/ContactSection'
import SellerDetails from '@/components/public/SellerDetails'
import type { Product } from '@/types'

export const revalidate = 60

export default async function Home() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('available', true)
    .order('created_at', { ascending: false })

  const products: Product[] = data ?? []

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection products={products} />
        <ContactSection />
        <SellerDetails />
      </main>
      <footer className="bg-[#FF6B6B] text-white text-center py-4 text-sm">
        Made with 💕 by Mum&apos;s Snack Shop
      </footer>
    </>
  )
}
