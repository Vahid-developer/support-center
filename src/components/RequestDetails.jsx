
import { X } from 'lucide-react'

function RequestDetails({ details, loading, error, onClose }) {
  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 mt-6">
        <p className="text-gray-500">Loading request details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 mt-6">
        <p className="text-red-600">{error}</p>
        <button
          onClick={onClose}
          className="mt-4 text-sm text-blue-600"
        >
          Back to requests
        </button>
      </div>
    )
  }

  if (!details) return null

  const request = details.request || details
  const statusHistory = details.statusHistory || []
  const messages = details.messages || []
  const booking = details.booking || {}
  const attachments = details.attachments || []

  return (
    <div className="bg-white border border-gray-200 rounded-lg mt-6">

      <div className="p-5 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Request Details
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Reference: {request.reference || '—'}
          </p>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-md text-gray-500 hover:bg-gray-100"
          aria-label="Close details"
        >
          <X size={20} />
        </button>
      </div>

      <div className="p-5 space-y-6">

        <section>
          <h3 className="font-semibold text-gray-800 mb-3">
            Request Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Subject</p>
              <p className="text-gray-800 mt-1">
                {request.subject || '—'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Category</p>
              <p className="text-gray-800 mt-1 capitalize">
                {request.category || '—'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Status</p>
              <p className="text-gray-800 mt-1 capitalize">
                {request.status?.replace('_', ' ') || '—'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Priority</p>
              <p className="text-gray-800 mt-1 capitalize">
                {request.priority || '—'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Created At</p>
              <p className="text-gray-800 mt-1">
                {request.createdAt
                  ? new Date(request.createdAt).toLocaleString()
                  : '—'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Reference</p>
              <p className="text-gray-800 mt-1">
                {request.reference || '—'}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-gray-500 text-sm">Description</p>
            <p className="text-gray-700 text-sm mt-1">
              {request.description || 'No description available.'}
            </p>
          </div>
        </section>

        <section className="border-t border-gray-100 pt-5">
          <h3 className="font-semibold text-gray-800 mb-3">
            Status History
          </h3>

          {statusHistory.length > 0 ? (
            <div className="space-y-3">
              {statusHistory.map((item, index) => (
                <div key={item.id || index} className="text-sm">
                  <p className="text-gray-800 capitalize">
                    {item.status?.replace('_', ' ') || 'Status update'}
                  </p>
                  <p className="text-gray-500 mt-1">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : '—'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">
              No status history available.
            </p>
          )}
        </section>

        <section className="border-t border-gray-100 pt-5">
          <h3 className="font-semibold text-gray-800 mb-3">
            Messages
          </h3>

          {messages.length > 0 ? (
            <div className="space-y-3">
              {messages.map((message, index) => (
                <div
                  key={message.id || index}
                  className="bg-gray-50 rounded-lg p-4"
                >
                  <p className="text-sm text-gray-800">
                    {message.message || message.content || '—'}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {message.createdAt
                      ? new Date(message.createdAt).toLocaleString()
                      : ''}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">
              No messages available.
            </p>
          )}
        </section>

        <section className="border-t border-gray-100 pt-5">
          <h3 className="font-semibold text-gray-800 mb-3">
            Booking Information
          </h3>

          {Object.keys(booking).length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {Object.entries(booking).map(([key, value]) => (
                <div key={key}>
                  <p className="text-gray-500 capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </p>
                  <p className="text-gray-800 mt-1">
                    {String(value ?? '—')}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">
              No booking information available.
            </p>
          )}
        </section>

        <section className="border-t border-gray-100 pt-5">
          <h3 className="font-semibold text-gray-800 mb-3">
            Attachments
          </h3>

          {attachments.length > 0 ? (
            <div className="space-y-2">
              {attachments.map((file, index) => (
                <div key={file.id || index} className="text-sm">
                  {file.url ? (
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {file.name || file.fileName || 'View attachment'}
                    </a>
                  ) : (
                    <p className="text-gray-700">
                      {file.name || file.fileName || 'Attachment'}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">
              No attachments available.
            </p>
          )}
        </section>

      </div>
    </div>
  )
}

export default RequestDetails
