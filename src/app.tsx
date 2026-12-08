import './styles/style.scss'
import * as React from 'react'
import App from './components/App'
import AppWrapper from './components/AppWrapper'
import { createRoot } from 'react-dom/client'
import { PostHogProvider } from 'posthog-js/react'
import getRootElement from './scripts/rootElement'

const options = {
  api_host: import.meta.env.REACT_APP_PUBLIC_POSTHOG_HOST,
}

createRoot(getRootElement()).render(
    <AppWrapper>
      <PostHogProvider
        apiKey={import.meta.env.REACT_APP_PUBLIC_POSTHOG_KEY}
        options={options}
      >
        <App />
      </PostHogProvider>
    </AppWrapper>
)
