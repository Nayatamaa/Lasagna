'use client'

type Tab = 'products' | 'orders'

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export default function Sidebar({ activeTab, onTabChange }: Props) {
  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'products', label: 'Products', icon: '🍡' },
    { key: 'orders', label: 'Orders', icon: '📋' },
  ]

  return (
    <aside className="w-full md:w-56 md:min-h-screen bg-white shadow-md md:shadow-none border-b md:border-b-0 md:border-r border-gray-100">
      <div className="p-5 hidden md:block">
        <p
          className="text-xl font-bold text-[#FF6B6B]"
          style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
        >
          🍡 Seller Dashboard
        </p>
        <p className="text-xs text-gray-400 mt-1">Manage your shop</p>
      </div>

      <nav className="flex md:flex-col p-2 gap-1">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-sm transition-colors w-full ${
              activeTab === tab.key
                ? 'bg-[#FF6B6B] text-white'
                : 'text-[#5C3D2E] hover:bg-[#FFF9F0]'
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
