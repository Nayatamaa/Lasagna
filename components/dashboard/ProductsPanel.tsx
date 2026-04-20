'use client'

import { useState, useEffect } from 'react'
import type { Product } from '@/types'

const EMPTY: Omit<Product, 'id' | 'created_at'> = {
  name: '', description: '', price: 0, image_url: null, available: true, category: '',
}

export default function ProductsPanel() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  async function fetchProducts() {
    const res = await fetch('/api/products')
    const data = await res.json()
    setProducts(data)
    setLoading(false)
  }

  useEffect(() => { fetchProducts() }, [])

  function openAdd() {
    setEditing(null)
    setForm(EMPTY)
    setShowModal(true)
  }

  function openEdit(p: Product) {
    setEditing(p)
    setForm({ name: p.name, description: p.description, price: p.price, image_url: p.image_url, available: p.available, category: p.category })
    setShowModal(true)
  }

  async function saveProduct() {
    setSaving(true)
    if (editing) {
      await fetch(`/api/products/${editing.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
    } else {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
    }
    await fetchProducts()
    setSaving(false)
    setShowModal(false)
  }

  async function deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return
    await fetch(`/api/products/${id}`, { method: 'DELETE' })
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  async function toggleAvailable(p: Product) {
    await fetch(`/api/products/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ available: !p.available }),
    })
    setProducts(prev => prev.map(x => x.id === p.id ? { ...x, available: !x.available } : x))
  }

  if (loading) return <div className="p-8 text-center text-gray-400">Loading products...</div>

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#5C3D2E]" style={{ fontFamily: 'var(--font-fredoka)' }}>
          Products 🍡
        </h2>
        <button
          onClick={openAdd}
          className="bg-[#6BCB77] text-white font-bold px-5 py-2 rounded-full hover:bg-[#57b863] transition-colors"
        >
          + Add Product
        </button>
      </div>

      {products.length === 0 ? (
        <p className="text-center text-gray-400 py-12">No products yet. Add your first snack!</p>
      ) : (
        <div className="space-y-3">
          {products.map(p => (
            <div key={p.id} className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#FFF0D6] flex items-center justify-center text-2xl flex-shrink-0">
                {p.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image_url} alt={p.name} className="w-full h-full rounded-xl object-cover" />
                ) : '🍡'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[#5C3D2E] truncate">{p.name}</p>
                <p className="text-sm text-gray-400 truncate">{p.category} · RM {p.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => toggleAvailable(p)}
                  className={`text-xs font-bold px-3 py-1 rounded-full transition-colors ${
                    p.available ? 'bg-[#6BCB77] text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {p.available ? 'Live' : 'Hidden'}
                </button>
                <button onClick={() => openEdit(p)} className="text-sm text-blue-500 hover:underline">Edit</button>
                <button onClick={() => deleteProduct(p.id)} className="text-sm text-red-400 hover:underline">Del</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold text-[#5C3D2E] mb-5" style={{ fontFamily: 'var(--font-fredoka)' }}>
              {editing ? 'Edit Product' : 'Add New Product'} 🍡
            </h3>
            <div className="space-y-3">
              {(['name', 'description', 'category'] as const).map(field => (
                <div key={field}>
                  <label className="block text-xs font-semibold text-[#5C3D2E] mb-1 capitalize">{field}</label>
                  <input
                    value={form[field] ?? ''}
                    onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    className="w-full border-2 border-[#FFD93D] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#FF6B6B]"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-[#5C3D2E] mb-1">Price (RM)</label>
                <input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                  className="w-full border-2 border-[#FFD93D] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#FF6B6B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3D2E] mb-1">Image URL (optional)</label>
                <input
                  value={form.image_url ?? ''}
                  onChange={e => setForm(f => ({ ...f, image_url: e.target.value || null }))}
                  placeholder="https://..."
                  className="w-full border-2 border-[#FFD93D] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#FF6B6B]"
                />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.available}
                  onChange={e => setForm(f => ({ ...f, available: e.target.checked }))}
                  className="w-4 h-4 accent-[#6BCB77]"
                />
                <span className="text-sm font-semibold text-[#5C3D2E]">Available on site</span>
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border-2 border-gray-200 text-gray-500 font-bold py-2 rounded-full hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={saveProduct}
                disabled={saving}
                className="flex-1 bg-[#FF6B6B] text-white font-bold py-2 rounded-full hover:bg-[#ff5252] disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
