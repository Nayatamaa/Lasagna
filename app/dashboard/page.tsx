'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import Sidebar from '@/components/dashboard/Sidebar'
import ProductsPanel from '@/components/dashboard/ProductsPanel'
import OrdersPanel from '@/components/dashboard/OrdersPanel'

type Tab = 'products' | 'orders'

export default function DashboardPage() {
  const [tab, setTab] = useState<Tab>('orders')
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth')
  }

  return (
    <div className="min-h-screen bg-[#FFF9F0]">
      {/* Top bar */}
      <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <span
          className="text-xl font-bold text-[#FF6B6B]"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          🍡 Mum&apos;s Snack Shop — Dashboard
        </span>
        <div className="flex items-center gap-4">
          <a
            href="/"
            target="_blank"
            className="text-sm text-[#6BCB77] font-semibold hover:underline"
          >
            View Shop ↗
          </a>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-400 hover:text-[#FF6B6B] font-semibold transition-colors"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        <Sidebar activeTab={tab} onTabChange={setTab} />
        <main className="flex-1 min-h-screen">
          {tab === 'products' ? <ProductsPanel /> : <OrdersPanel />}
        </main>
      </div>
    </div>
  )
}
