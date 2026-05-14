import React from 'react'
import ReactDOM from 'react-dom/client'
import { BootError, BootScreen } from './Components/BootScreens'
import ErrorBoundary from './Components/ErrorBoundary'
import './index.css'

const root = ReactDOM.createRoot(document.getElementById('root')!)

root.render(
  <React.StrictMode>
    <BootScreen />
  </React.StrictMode>,
)

const startApp = async () => {
  try {
    await import('./i18n/config')
    const { default: App } = await import('./App')

    root.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>,
    )
  } catch (error) {
    console.error('GrowCast startup error:', error)
    root.render(
      <React.StrictMode>
        <BootError error={error} />
      </React.StrictMode>,
    )
  }
}

void startApp()
