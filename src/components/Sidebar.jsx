
import { LayoutDashboard, Headphones, Settings } from 'lucide-react'

function Sidebar() {
  return (
    <aside className="hidden md:block w-56 min-h-screen bg-white border-r border-gray-200 p-5 shrink-0">
      <h2 className="text-xl font-bold text-blue-600 mb-10">
        Support Center
      </h2>

      <nav className="space-y-3">
        <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-600">
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button className="w-full flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50">
          <Headphones size={19} />
          Requests
        </button>

        <button className="w-full flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50">
          <Settings size={19} />
          Settings
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
