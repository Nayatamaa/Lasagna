'use client'

import type { Product, OrderItem } from '@/types'

interface Props {
  product: Product
  onAdd: (item: OrderItem) => void
}

export default function ProductCard({ product, onAdd }: Props) {
  function handleAdd() {
    onAdd({ product_id: product.id, name: product.name, qty: 1, price: product.price })
  }

  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden hover:-translate-y-1 transition-transform duration-200 flex flex-col">
      <div className="bg-[#FFF0D6] h-44 flex items-center justify-center text-6xl">
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          '🍡'
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-semibold text-[#FF6B6B] uppercase tracking-wide mb-1">
          {product.category}
        </span>
        <h3
          className="text-lg font-bold text-[#5C3D2E] mb-1"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 flex-1">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-[#FF6B6B]">
            RM {product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className="bg-[#6BCB77] text-white text-sm font-bold px-4 py-2 rounded-full hover:bg-[#57b863] transition-colors"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  )
}
