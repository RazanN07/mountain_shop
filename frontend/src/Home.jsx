import React from "react";

function Home({ role, onLogout }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navbar */}
      <nav className="bg-white p-4 border-b border-slate-200 flex justify-between items-center shadow-sm sticky top-0 z-50">
        
        {/* LOGO */}
        <span className="text-xl font-black tracking-wider text-slate-900 flex-shrink-0">
          MOUNTAIN <span className="text-red-600">SHOP</span> 🏔️
        </span>

        {/* 🔍 BAR PENCARIAN (TENGAH) */}
        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative">
            {/* Mengganti icon dengan emoji 🔍 */}
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 text-sm">
              🔍
            </span>
            <input
              type="text"
              placeholder="Cari perlengkapan mendaki gunung..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 bg-slate-50 text-sm rounded-full focus:outline-none focus:border-red-600 focus:bg-white transition-all text-slate-700"
            />
          </div>
        </div>

        {/* MENU KANAN (KERANJANG, ADMIN, LOGOUT) */}
        <div className="flex items-center space-x-6 flex-shrink-0">
          <div className="flex items-center space-x-6 text-sm font-medium text-slate-600">
            {role === 'admin' && (
              <a href="#" className="text-red-600 font-bold hover:text-red-700 transition-colors">
                Panel Admin
              </a>
            )}
            
            {/* 🛒 ICON KERANJANG (Mengganti icon dengan emoji 🛒) */}
            <button className="relative p-2 text-slate-700 hover:text-red-600 transition-colors focus:outline-none text-lg">
              🛒
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full scale-75">
                0
              </span>
            </button>
          </div>

          {/* BUTTON KELUAR */}
          <button 
            onClick={onLogout} 
            className="text-xs font-bold border border-slate-300 text-slate-600 px-3 py-1.5 rounded hover:bg-slate-100 transition-colors uppercase tracking-wider"
          >
            Keluar
          </button>
        </div>
      </nav>
    </div>
  );
}

export default Home;