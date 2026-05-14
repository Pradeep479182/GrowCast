export const BootScreen = () => (
  <main className="flex min-h-screen items-center justify-center bg-eco-light p-6 text-gray-900">
    <div className="text-center">
      <h1 className="mb-2 text-4xl font-bold text-gradient">GrowCast</h1>
      <p className="text-gray-600">Starting app...</p>
    </div>
  </main>
)

export const BootError = ({ error }: { error: unknown }) => (
  <main className="min-h-screen bg-eco-light p-6 text-gray-900">
    <div className="mx-auto mt-20 max-w-2xl rounded-lg border border-red-200 bg-white p-6 shadow-lg">
      <h1 className="mb-3 text-2xl font-bold text-red-600">GrowCast could not load</h1>
      <p className="mb-4 text-gray-700">
        A startup import failed before React could render the app.
      </p>
      <pre className="overflow-auto rounded bg-red-50 p-4 text-sm text-red-700">
        {error instanceof Error ? error.message : String(error)}
      </pre>
    </div>
  </main>
)
