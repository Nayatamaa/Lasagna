'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Order, OrderStatus } from '@/types'
import { createClient } from '@/lib/supabase'

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  preparing: 'bg-blue-100 text-blue-700',
  ready: 'bg-green-100 text-green-700',
  delivered: 'bg-gray-100 text-gray-500',
}

const STATUS_OPTIONS: OrderStatus[] = ['pending', 'preparing', 'ready', 'delivered']

export default function OrdersPanel() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = useCallback(async () => {
    const res = await fetch('/api/orders')
    if (res.ok) {
      const data = await res.json()
      setOrders(data)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchOrders()

    // Realtime subscription
    const supabase = createClient()
    const channel = supabase
      .channel('orders-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        fetchOrders()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetchOrders])

  async function updateStatus(id: string, status: OrderStatus) {
    await fetch(`/api/orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
  }

  if (loading) return <div className="p-8 text-center text-gray-400">Loading orders...</div>

  const active = orders.filter(o => o.status !== 'delivered')
  const done = orders.filter(o => o.status === 'delivered')

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-[#5C3D2E] mb-6" style={{ fontFamily: 'var(--font-fredoka)' }}>
        Orders 📋
      </h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-400 py-12">No orders yet. Share your shop link!</p>
      ) : (
        <>
          {active.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">Active ({active.length})</h3>
              <div className="space-y-3">
                {active.map(order => (
                  <OrderCard key={order.id} order={order} onStatusChange={updateStatus} />
                ))}
              </div>
            </div>
          )}
          {done.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">Delivered ({done.length})</h3>
              <div className="space-y-3 opacity-60">
                {done.map(order => (
                  <OrderCard key={order.id} order={order} onStatusChange={updateStatus} />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function OrderCard({ order, onStatusChange }: { order: Order; onStatusChange: (id: string, s: OrderStatus) => void }) {
  const date = new Date(order.created_at).toLocaleString('en-MY', { dateStyle: 'short', timeStyle: 'short' })

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-bold text-[#5C3D2E]">{order.customer_name}</p>
          <p className="text-xs text-gray-400">{order.customer_contact} · {date}</p>
        </div>
        <select
          value={order.status}
          onChange={e => onStatusChange(order.id, e.target.value as OrderStatus)}
          className={`text-xs font-bold px-3 py-1 rounded-full border-0 cursor-pointer ${STATUS_COLORS[order.status]}`}
        >
          {STATUS_OPTIONS.map(s => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>
      <div className="text-sm text-gray-600 space-y-0.5">
        {order.items.map((item, i) => (
          <p key={i}>{item.qty}x {item.name} <span className="text-gray-400">· RM {(item.price * item.qty).toFixed(2)}</span></p>
        ))}
      </div>
      {order.notes && <p className="text-xs text-gray-400 mt-2 italic">Note: {order.notes}</p>}
      <p className="text-right font-bold text-[#FF6B6B] mt-2">Total: RM {order.total.toFixed(2)}</p>
    </div>
  )
}
