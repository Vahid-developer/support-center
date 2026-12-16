
import { Search, Bell } from 'lucide-react'

function Header() {
  return (
    <header className="min-h-16 bg-white border-b border-gray-200 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3">
      <h1 className="text-lg font-semibold text-gray-800">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
          <Search size={17} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-32 lg:w-40"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="text-gray-500 hover:text-blue-600"
        >
          <Bell size={20} />
        </button>
      </div>
    </header>
  )
}

export default Header
