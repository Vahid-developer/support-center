
function FilterBar({ filters, onFilterChange, typeOptions = [] }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mt-6">
      <div className="flex flex-wrap gap-3">

        {/* Category */}
        <select
          value={filters.category || ''}
          onChange={(e) => onFilterChange('category', e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">All Categories</option>
          <option value="flight">Flight</option>
          <option value="hotel">Hotel</option>
          <option value="rail">Rail</option>
          <option value="other">Other</option>
        </select>

        {/* Status */}
        <select
          value={filters.status || ''}
          onChange={(e) => onFilterChange('status', e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in_process">In Progress</option>
          <option value="need_reply">Need Reply</option>
          <option value="closed">Closed</option>
        </select>

        {/* Priority */}
        <select
          value={filters.priority || ''}
          onChange={(e) => onFilterChange('priority', e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        {/* Unread */}
        <select
          value={filters.unread || ''}
          onChange={(e) => onFilterChange('unread', e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">All Requests</option>
          <option value="true">Unread</option>
          <option value="false">Read</option>
        </select>

        {/* Request Type */}
        <select
          value={filters.type || ''}
          onChange={(e) => onFilterChange('type', e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">All Types</option>
          {typeOptions.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

        {/* Reference or PO Number */}
        <input
          type="text"
          value={filters.reference || ''}
          onChange={(e) => onFilterChange('reference', e.target.value)}
          placeholder="Reference / PO Number"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />

        {/* From Date */}
        <input
          type="date"
          value={filters.fromDate || ''}
          onChange={(e) => onFilterChange('fromDate', e.target.value)}
          aria-label="From date"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />

        {/* To Date */}
        <input
          type="date"
          value={filters.toDate || ''}
          onChange={(e) => onFilterChange('toDate', e.target.value)}
          aria-label="To date"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />

        {/* Sort By */}
        <select
          value={filters.sortBy || 'createdAt'}
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="createdAt">Created Date</option>
          <option value="updatedAt">Updated Date</option>
          <option value="priority">Priority</option>
          <option value="reference">Reference</option>
        </select>

        {/* Sort Direction */}
        <select
          value={filters.sortDirection || 'desc'}
          onChange={(e) => onFilterChange('sortDirection', e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>

        {/* Clear Filters */}
        <button
          type="button"
          onClick={() => onFilterChange('reset', '')}
          className="px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md"
        >
          Clear Filters
        </button>

      </div>
    </div>
  )
}

export default FilterBar
