'use client'

import { useState } from 'react'
import type { Product, OrderItem } from '@/types'
import ProductCard from './ProductCard'
import OrderForm from './OrderForm'

interface Props {
  products: Product[]
}

export default function ProductsSection({ products }: Props) {
  const [cart, setCart] = useState<OrderItem[]>([])
  const [category, setCategory] = useState('All')

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))]
  const visible = products.filter(p => p.available && (category === 'All' || p.category === category))

  function addToCart(item: OrderItem) {
    setCart(prev => {
      const existing = prev.find(c => c.product_id === item.product_id)
      if (existing) {
        return prev.map(c => c.product_id === item.product_id ? { ...c, qty: c.qty + 1 } : c)
      }
      return [...prev, item]
    })
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <>
      <section id="products" className="py-14 px-4 bg-[#FFF9F0]">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl font-bold text-center text-[#5C3D2E] mb-2"
            style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
          >
            Today&apos;s Snacks 🍢
          </h2>
          <p className="text-center text-gray-500 mb-6">Fresh and made to order!</p>

          {/* Category filter */}
          <div className="flex gap-2 flex-wrap justify-center mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  category === cat
                    ? 'bg-[#FF6B6B] text-white'
                    : 'bg-white text-[#5C3D2E] border border-[#FF6B6B] hover:bg-[#FFD93D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="text-center text-gray-400 py-12">No snacks available right now 😢 Check back soon!</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map(product => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Floating cart */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <a
            href="#order"
            className="flex items-center gap-2 bg-[#FF6B6B] text-white font-bold px-5 py-3 rounded-full shadow-xl hover:bg-[#ff5252] transition-colors"
          >
            🛒 {cart.reduce((s, i) => s + i.qty, 0)} items · RM {total.toFixed(2)}
          </a>
        </div>
      )}

      <section id="order" className="py-14 px-4 bg-white">
        <div className="max-w-xl mx-auto">
          <h2
            className="text-4xl font-bold text-center text-[#5C3D2E] mb-2"
            style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
          >
            Place Your Order 🛒
          </h2>
          <p className="text-center text-gray-500 mb-8">Fill in your details and we&apos;ll get it ready!</p>
          <OrderForm cart={cart} setCart={setCart} />
        </div>
      </section>
    </>
  )
}
