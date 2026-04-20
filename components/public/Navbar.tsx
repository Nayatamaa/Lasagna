'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#FF6B6B] shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <span
          className="text-white text-2xl font-bold"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          🍡 Mum&apos;s Snack Shop
        </span>
        <div className="flex gap-5 text-white font-semibold text-sm">
          <a href="#products" className="hover:text-yellow-200 transition-colors">Snacks</a>
          <a href="#order" className="hover:text-yellow-200 transition-colors">Order</a>
          <a href="#contact" className="hover:text-yellow-200 transition-colors">Contact</a>
          <a href="#about" className="hover:text-yellow-200 transition-colors">About</a>
          <Link href="/auth" className="hover:text-yellow-200 transition-colors">Seller</Link>
        </div>
      </div>
    </nav>
  )
}
