import React from 'react'

export default function Header({ currentPage, onNavigate }) {
  return (
    <header className="h-14 bg-dark-800 border-b border-dark-600 flex items-center justify-between px-4 flex-shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-white">DEX</span>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <button 
            onClick={() => onNavigate('trade')}
            className={`${currentPage === 'trade' ? 'text-white font-medium' : 'text-gray-400 hover:text-white'} transition`}
          >
            Trade
          </button>
          <button 
            onClick={() => onNavigate('portfolio')}
            className={`${currentPage === 'portfolio' ? 'text-white font-medium' : 'text-gray-400 hover:text-white'} transition`}
          >
            Portfolio
          </button>
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition">
          Connect Wallet
        </button>
      </div>
    </header>
  )
}