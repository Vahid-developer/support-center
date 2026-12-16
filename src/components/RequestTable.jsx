
function RequestTable({ requests = [], onSelectRequest }) {
  const getStatusStyle = (status) => {
    const styles = {
      open: 'bg-blue-100 text-blue-700',
      in_process: 'bg-orange-100 text-orange-700',
      need_reply: 'bg-purple-100 text-purple-700',
      closed: 'bg-green-100 text-green-700',
    }

    return styles[status] || 'bg-gray-100 text-gray-600'
  }

  const getPriorityStyle = (priority) => {
    const styles = {
      high: 'text-red-600',
      medium: 'text-orange-600',
      low: 'text-green-600',
    }

    return styles[priority] || 'text-gray-600'
  }

  const formatStatus = (status) => {
    if (!status) return 'Unknown'

    return status
      .replace('_', ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  }

  const formatDate = (date) => {
    if (!date) return '—'

    return new Date(date).toLocaleDateString('en-GB')
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 mt-8">

      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-800">
          Support Requests
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          View and manage your recent requests
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-4">Reference</th>
              <th className="px-5 py-4">Subject</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Priority</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Created At</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {requests.length > 0 ? (
              requests.map((request) => (
                <tr
                  key={request.reference}
                  onClick={() => onSelectRequest?.(request)}
                  className="hover:bg-gray-50 cursor-pointer transition"
                >
                  <td className="px-5 py-4 text-sm font-medium text-blue-600 whitespace-nowrap">
                    {request.reference || '—'}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700 min-w-48">
                    {request.subject || '—'}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600 capitalize">
                    {request.category || '—'}
                  </td>

                  <td className={`px-5 py-4 text-sm font-medium capitalize ${getPriorityStyle(request.priority)}`}>
                    {request.priority || '—'}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusStyle(request.status)}`}>
                      {formatStatus(request.status)}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500 whitespace-nowrap">
                    {formatDate(request.createdAt)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="px-5 py-12 text-center text-gray-400 text-sm"
                >
                  No support requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default RequestTable
