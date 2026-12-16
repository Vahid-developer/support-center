
import { Inbox, Clock, MessageCircle, CheckCircle } from 'lucide-react'

function StatsCards({ statusCounts = {} }) {
  const stats = [
    {
      title: 'Open Requests',
      value: statusCounts.open,
      icon: Inbox,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      title: 'In Progress',
      value: statusCounts.in_process,
      icon: Clock,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
    {
      title: 'Need Reply',
      value: statusCounts.need_reply,
      icon: MessageCircle,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      title: 'Closed',
      value: statusCounts.closed,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className="bg-white p-5 rounded-xl border border-gray-200 flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">
                {item.title}
              </p>

              <h3 className="text-2xl font-bold text-gray-800 mt-2">
                {item.value ?? '—'}
              </h3>
            </div>

            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.bg}`}>
              <Icon size={23} className={item.color} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default StatsCards
