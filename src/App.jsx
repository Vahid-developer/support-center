
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import StatsCards from './components/StatsCards'
import FilterBar from './components/FilterBar'
import RequestTable from './components/RequestTable'
import Pagination from './components/Pagination'
import RequestDetails from './components/RequestDetails'
import NewRequestForm from './components/NewRequestForm'

import useRequests from './hooks/useRequests'
import useRequestDetails from './hooks/useRequestDetails'
import useMetadata from './hooks/useMetadata'

import { createRequest } from './services/api'

const initialFilters = {
  category: '',
  status: '',
  priority: '',
  unread: '',
  type: '',
  reference: '',
  fromDate: '',
  toDate: '',
  page: 1,
  pageSize: 10,
  sortBy: 'createdAt',
  sortDirection: 'desc',
}

function App() {
  const [searchParams] = useSearchParams()
  const scenario = searchParams.get('scenario') || ''

  const [filters, setFilters] = useState(initialFilters)
  const [selectedReference, setSelectedReference] = useState(null)
  const [showNewRequest, setShowNewRequest] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const currentFilters = {
    ...filters,
    scenario,
  }

  const {
    requests,
    statusCounts,
    pagination,
    loading,
    error,
  } = useRequests(currentFilters)

  const {
    details,
    loading: detailsLoading,
    error: detailsError,
  } = useRequestDetails(selectedReference)

  const {
    metadata,
    loading: metadataLoading,
    error: metadataError,
  } = useMetadata()

  const categoryOptions = metadata?.categories || []

  const selectedCategory = categoryOptions.find(
    (item) => item.value === filters.category
  )

  const typeOptions = selectedCategory?.types || []

  function handleFilterChange(name, value) {
    if (name === 'reset') {
      setFilters(initialFilters)
      return
    }

    setFilters((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'category' ? { type: '' } : {}),
      page: 1,
    }))
  }

  function handlePageChange(newPage) {
    setFilters((previous) => ({
      ...previous,
      page: newPage,
    }))
  }

  async function handleCreateRequest(formData) {
    try {
      setSubmitting(true)
      setSubmitError('')

      await createRequest(formData)

      setShowNewRequest(false)
      setFilters(initialFilters)
    } catch (err) {
      setSubmitError(err.message || 'Failed to create request')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <Header />

        <main className="p-4 sm:p-5 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Welcome to Support Center
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Manage and track all your support requests in one place.
              </p>
            </div>

            <button
              onClick={() => setShowNewRequest((previous) => !previous)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm"
            >
              {showNewRequest ? 'View Requests' : 'New Request'}
            </button>
          </div>

          {showNewRequest ? (
            <div>
              <NewRequestForm
                onSubmit={handleCreateRequest}
                onClose={() => setShowNewRequest(false)}
                categoryOptions={categoryOptions}
                submitting={submitting}
              />

              {submitError && (
                <p className="text-sm text-red-600 mt-3">
                  {submitError}
                </p>
              )}
            </div>
          ) : (
            <>
              <StatsCards statusCounts={statusCounts} />

              <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                typeOptions={typeOptions}
              />

              {metadataError && (
                <p className="text-sm text-red-600 mt-3">
                  Could not load filter options: {metadataError}
                </p>
              )}

              {metadataLoading && (
                <p className="text-sm text-gray-500 mt-3">
                  Loading filter options...
                </p>
              )}

              {loading ? (
                <div className="bg-white rounded-xl border border-gray-200 p-10 mt-8 text-center text-gray-500">
                  Loading support requests...
                </div>
              ) : error ? (
                <div className="bg-white rounded-xl border border-red-200 p-8 mt-8 text-center">
                  <p className="text-red-600">{error}</p>

                  <button
                    onClick={() => setFilters({ ...filters })}
                    className="mt-4 text-sm text-blue-600 hover:underline"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <>
                  <RequestTable
                    requests={requests}
                    onSelectRequest={(request) =>
                      setSelectedReference(request.reference)
                    }
                  />

                  <Pagination
                    pagination={pagination}
                    onPageChange={handlePageChange}
                  />
                </>
              )}
            </>
          )}

          {selectedReference && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
                <div className="flex justify-between items-center mb-5">
                  <h2 className="text-xl font-bold text-gray-800">
                    Request Details
                  </h2>

                  <button
                    onClick={() => setSelectedReference(null)}
                    className="text-gray-500 hover:text-gray-800"
                  >
                    Close
                  </button>
                </div>

                {detailsLoading ? (
                  <p className="text-gray-500">
                    Loading request details...
                  </p>
                ) : detailsError ? (
                  <p className="text-red-600">{detailsError}</p>
                ) : details ? (
                  <RequestDetails details={details} />
                ) : null}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
