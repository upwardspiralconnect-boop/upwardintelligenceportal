import { createRoot } from 'react-dom/client'
import '@/index.css'
import ChatPanel from './ChatPanel'
import { validConfig } from './knowledge'

const root = createRoot(document.getElementById('root')!)
if (window.parent === window) {
  root.render(<ChatPanel />)
} else {
  // The installer passes a dedicated channel. It only receives close requests.
  function initialize(event: MessageEvent) {
    if (event.source !== window.parent || event.data?.type !== 'upward:init' || !event.ports[0]) return
    window.removeEventListener('message', initialize)
    const close = () => event.ports[0].postMessage('close')
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') close()
    })
    const config: unknown = event.data.config
    if (config !== undefined && !validConfig(config)) {
      root.render(<p role="alert" className="p-6">Chat setup is incomplete. Please contact the website owner.</p>)
      return
    }
    root.render(<ChatPanel config={config} onClose={close} />)
  }
  window.addEventListener('message', initialize)
}
