
function Pagination({ pagination, onPageChange }) {
  const currentPage = pagination.page || 1
  const totalPages = pagination.totalPages || 1
  const totalItems = pagination.totalItems || 0

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mt-4 flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm text-gray-500">
        Total requests: {totalItems}
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="px-4 py-2 text-sm border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Previous
        </button>

        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="px-4 py-2 text-sm border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Pagination
