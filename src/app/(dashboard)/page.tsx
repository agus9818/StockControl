export default function Home() {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center pb-6 border-b border-zinc-200">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Dashboard</h1>
          <p className="text-zinc-500 mt-1">Resumen de actividad de hoy</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric Card 1 */}
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-sm font-medium text-zinc-500">Ventas del Día</h3>
          <p className="text-3xl font-bold text-zinc-900 mt-2">$0</p>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-sm font-medium text-zinc-500">Productos Vendidos</h3>
          <p className="text-3xl font-bold text-zinc-900 mt-2">0</p>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm border-l-4 border-l-orange-500">
          <h3 className="text-sm font-medium text-zinc-500">Alertas de Stock</h3>
          <p className="text-3xl font-bold text-orange-600 mt-2">0</p>
        </div>
      </div>
    </div>
  );
}
