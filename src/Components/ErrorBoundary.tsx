import React from 'react'

interface ErrorBoundaryState {
  error: Error | null
}

class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    error: null,
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error) {
    console.error('Application render error:', error)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="min-h-screen bg-eco-light p-6 text-gray-900">
          <div className="mx-auto mt-20 max-w-2xl rounded-lg border border-red-200 bg-white p-6 shadow-lg">
            <h1 className="mb-3 text-2xl font-bold text-red-600">GrowCast could not start</h1>
            <p className="mb-4 text-gray-700">
              A runtime error stopped the app from rendering. Check your Firebase `.env` values and the browser console.
            </p>
            <pre className="overflow-auto rounded bg-red-50 p-4 text-sm text-red-700">
              {this.state.error.message}
            </pre>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
