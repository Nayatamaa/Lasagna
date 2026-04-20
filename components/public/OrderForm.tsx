'use client'

import { useState } from 'react'
import type { OrderItem } from '@/types'

interface Props {
  cart: OrderItem[]
  setCart: (cart: OrderItem[]) => void
}

export default function OrderForm({ cart, setCart }: Props) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  function updateQty(product_id: string, delta: number) {
    setCart(
      cart
        .map(i => i.product_id === product_id ? { ...i, qty: i.qty + delta } : i)
        .filter(i => i.qty > 0)
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!cart.length) { setError('Your cart is empty!'); return }
    setLoading(true)
    setError('')

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer_name: name, customer_contact: contact, items: cart, notes }),
    })

    if (!res.ok) {
      const data = await res.json()
      setError(data.error || 'Something went wrong')
      setLoading(false)
      return
    }

    setSubmitted(true)
    setCart([])
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-[#5C3D2E] mb-2" style={{ fontFamily: 'var(--font-fredoka)' }}>
          Order Placed!
        </h3>
        <p className="text-gray-500">We&apos;ll get your snacks ready soon. Thanks for ordering!</p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-[#FF6B6B] font-semibold underline"
        >
          Order more?
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-[#5C3D2E] mb-1">Your Name</label>
        <input
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Sarah"
          className="w-full border-2 border-[#FFD93D] rounded-2xl px-4 py-2.5 outline-none focus:border-[#FF6B6B] transition-colors"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-[#5C3D2E] mb-1">Phone / WhatsApp</label>
        <input
          required
          value={contact}
          onChange={e => setContact(e.target.value)}
          placeholder="e.g. 012-3456789"
          className="w-full border-2 border-[#FFD93D] rounded-2xl px-4 py-2.5 outline-none focus:border-[#FF6B6B] transition-colors"
        />
      </div>

      {/* Cart */}
      {cart.length > 0 && (
        <div>
          <label className="block text-sm font-semibold text-[#5C3D2E] mb-2">Your Order</label>
          <div className="space-y-2">
            {cart.map(item => (
              <div key={item.product_id} className="flex items-center justify-between bg-[#FFF9F0] rounded-2xl px-4 py-2">
                <span className="font-semibold text-[#5C3D2E] text-sm">{item.name}</span>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => updateQty(item.product_id, -1)} className="w-7 h-7 rounded-full bg-[#FF6B6B] text-white font-bold text-lg leading-none">−</button>
                  <span className="w-5 text-center font-bold">{item.qty}</span>
                  <button type="button" onClick={() => updateQty(item.product_id, 1)} className="w-7 h-7 rounded-full bg-[#6BCB77] text-white font-bold text-lg leading-none">+</button>
                  <span className="text-sm text-gray-500 ml-2">RM {(item.price * item.qty).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-right font-bold text-[#FF6B6B] mt-2">Total: RM {total.toFixed(2)}</div>
        </div>
      )}

      {cart.length === 0 && (
        <p className="text-center text-gray-400 py-4">No items yet — add some snacks above! 🍡</p>
      )}

      <div>
        <label className="block text-sm font-semibold text-[#5C3D2E] mb-1">Special Notes (optional)</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Any allergies or special requests?"
          rows={3}
          className="w-full border-2 border-[#FFD93D] rounded-2xl px-4 py-2.5 outline-none focus:border-[#FF6B6B] transition-colors resize-none"
        />
      </div>

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}

      <button
        type="submit"
        disabled={loading || cart.length === 0}
        className="w-full bg-[#FF6B6B] text-white font-bold py-3 rounded-full text-lg hover:bg-[#ff5252] transition-colors disabled:opacity-50"
        style={{ fontFamily: 'var(--font-fredoka)' }}
      >
        {loading ? 'Placing order...' : 'Place Order! 🎉'}
      </button>
    </form>
  )
}
