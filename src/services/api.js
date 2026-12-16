
const BASE_URL = 'https://ababilb2b.ir'

// Handle API errors
async function handleResponse(response) {
  if (!response.ok) {
    if (response.status === 429) {
      throw new Error(
        'Too many requests. Please try again later.'
      )
    }

    if (response.status === 503) {
      throw new Error(
        'Server is temporarily unavailable. Please try again.'
      )
    }

    let errorMessage = 'Something went wrong. Please try again.'

    try {
      const data = await response.json()

      errorMessage =
        data.title ||
        data.message ||
        data.detail ||
        errorMessage
    } catch {
      // Keep the default error message
    }

    throw new Error(errorMessage)
  }

  return response.json()
}

// Get support center metadata
export async function getMetadata(signal) {
  const response = await fetch(
    `${BASE_URL}/api/mock/support/metadata`,
    { signal }
  )

  return handleResponse(response)
}

// Get support requests
export async function getRequests(filters = {}, signal) {
  const params = new URLSearchParams()

  Object.entries(filters).forEach(([key, value]) => {
    if (
      value !== '' &&
      value !== undefined &&
      value !== null
    ) {
      params.append(key, value)
    }
  })

  const response = await fetch(
    `${BASE_URL}/api/mock/support/requests?${params.toString()}`,
    { signal }
  )

  return handleResponse(response)
}

// Get request details
export async function getRequestDetails(reference, signal) {
  const response = await fetch(
    `${BASE_URL}/api/mock/support/requests/${encodeURIComponent(reference)}`,
    { signal }
  )

  return handleResponse(response)
}

// Create a new support request
export async function createRequest(requestData) {
  const response = await fetch(
    `${BASE_URL}/api/mock/support/requests`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    }
  )

  return handleResponse(response)
}
