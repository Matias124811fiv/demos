import { renderToString } from 'react-dom/server'
import App from '../src/App.jsx'

/** Entry de build SSR: lo consume scripts/prerender.mjs. */
export function render() {
  return renderToString(<App />)
}
