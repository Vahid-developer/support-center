
# Support Center Dashboard

A responsive Support Center dashboard built with React, JavaScript, and Tailwind CSS.

## Features

- Display support requests from the API
- View request statistics by status
- Filter requests by category, status, priority, type, and date
- Search requests by reference or PO number
- Sort requests by different fields
- Server-side pagination
- View detailed information about each request
- Create new support requests
- Loading, empty, and error states
- Responsive layout for mobile and desktop
- API error handling, including rate limiting (429)

## Technologies

- React
- JavaScript
- Tailwind CSS
- Vite
- React Router DOM
- Lucide React
- Fetch API

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Go to the project folder:

```bash
cd support-center
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## API

The project uses the provided mock Support Center API.

Base URL:

https://ababilb2b.ir

Available endpoints:

- GET `/api/mock/support/metadata`
- GET `/api/mock/support/requests`
- GET `/api/mock/support/requests/{reference}`
- POST `/api/mock/support/requests`

## API Scenarios

The API supports different test scenarios:

- `?scenario=slow` - Simulates a delayed response
- `?scenario=empty` - Returns an empty list
- `?scenario=error` - Simulates a server error
- `?scenario=rate_limit` - Simulates a rate limit error

Example:

`http://localhost:5173/?scenario=empty`

## Notes

- The API uses mock data.
- Creating a support request returns a response but does not permanently save the request.
- No authentication is required for the provided mock endpoints.

## Author

Front-End Developer Assessment
