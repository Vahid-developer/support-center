
import { useEffect, useState } from 'react'
import { getMetadata } from '../services/api'

function useMetadata() {
  const [metadata, setMetadata] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchMetadata() {
      try {
        setLoading(true)
        setError('')

        const data = await getMetadata(controller.signal)

        setMetadata(data)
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

    fetchMetadata()

    return () => {
      controller.abort()
    }
  }, [])

  return {
    metadata,
    loading,
    error,
  }
}

export default useMetadata
