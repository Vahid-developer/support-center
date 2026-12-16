
import { useEffect, useState } from 'react'
import { getRequestDetails } from '../services/api'

function useRequestDetails(reference) {
  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!reference) return

    const controller = new AbortController()

    async function fetchDetails() {
      try {
        setLoading(true)
        setError('')
        setDetails(null)

        const data = await getRequestDetails(
          reference,
          controller.signal
        )

        setDetails(data)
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

    fetchDetails()

    return () => {
      controller.abort()
    }
  }, [reference])

  return {
    details: reference ? details : null,
    loading: reference ? loading : false,
    error: reference ? error : '',
  }
}

export default useRequestDetails
