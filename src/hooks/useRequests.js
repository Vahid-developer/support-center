
import { useEffect, useState } from 'react'
import { getRequests } from '../services/api'

function useRequests(filters = {}) {
  const [requests, setRequests] = useState([])
  const [statusCounts, setStatusCounts] = useState({})
  const [pagination, setPagination] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const {
    category = '',
    status = '',
    priority = '',
    unread = '',
    type = '',
    reference = '',
    fromDate = '',
    toDate = '',
    page = 1,
    pageSize = 10,
    sortBy = 'createdAt',
    sortDirection = 'desc',
    scenario = '',
  } = filters

  useEffect(() => {
    const controller = new AbortController()

    async function fetchRequests() {
      try {
        setLoading(true)
        setError('')

        const data = await getRequests(
          {
            category,
            status,
            priority,
            unread,
            type,
            reference,
            fromDate,
            toDate,
            page,
            pageSize,
            sortBy,
            sortDirection,
            scenario,
          },
          controller.signal
        )

        setRequests(data.items || [])
        setStatusCounts(data.statusCounts || {})
        setPagination(data.pagination || {})
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchRequests()

    return () => controller.abort()
  }, [
    category,
    status,
    priority,
    unread,
    type,
    reference,
    fromDate,
    toDate,
    page,
    pageSize,
    sortBy,
    sortDirection,
    scenario,
  ])

  return {
    requests,
    statusCounts,
    pagination,
    loading,
    error,
  }
}

export default useRequests
