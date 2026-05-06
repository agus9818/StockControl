import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-zinc-900 text-white flex flex-col h-screen fixed top-0 left-0">
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-xl font-bold tracking-tight text-white">
          Stock<span className="text-blue-500">Pro</span>
        </h1>
        <p className="text-xs text-zinc-400 mt-1">SaaS Multi-tenant</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <Link
          href="/"
          className="flex items-center space-x-3 px-3 py-2.5 bg-blue-600/10 text-blue-500 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
          </svg>
          <span className="font-medium">Dashboard</span>
        </Link>
        <Link
          href="/productos"
          className="flex items-center space-x-3 px-3 py-2.5 text-zinc-400 hover:bg-zinc-800 hover:text-white rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
          </svg>
          <span className="font-medium">Productos</span>
        </Link>
        <Link
          href="/ventas"
          className="flex items-center space-x-3 px-3 py-2.5 text-zinc-400 hover:bg-zinc-800 hover:text-white rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <span className="font-medium">Nueva Venta</span>
        </Link>
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
            <span className="text-sm font-medium">U</span>
          </div>
          <div>
            <p className="text-sm font-medium text-white">Usuario Demo</p>
            <p className="text-xs text-zinc-500">Local de Prueba</p>
          </div>
        </div>
      </div>
    </div>
  );
}
