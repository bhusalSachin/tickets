import { createRoot } from 'react-dom/client'
import App from './App'

const container = document.getElementById('root') as HTMLElement | null
if (container) {
  createRoot(container).render(<App />)
} else {
  console.error('Root element not found')
}