// Install once per page. Only the launcher runs in the host document.
(() => {
  const script = document.currentScript
  if (!script?.src || document.getElementById('upward-chat')) return
  const url = new URL('/widget.html', script.src)
  let config
  if (script.hasAttribute('data-chat')) {
    try {
      config = JSON.parse(script.dataset.chat)
    } catch {
      console.error('Upward chat could not read data-chat. Copy the full snippet from Knowledge Assistant.')
      return
    }
  }

  const host = document.createElement('div')
  host.id = 'upward-chat'
  const shadow = host.attachShadow({ mode: 'open' })
  shadow.innerHTML = `
    <style>
      :host { all: initial; position: fixed; bottom: max(16px, env(safe-area-inset-bottom)); right: 16px; z-index: 2147483646; }
      button {
        display: grid; place-items: center; margin-left: auto; width: 56px; height: 56px;
        padding: 0; border-radius: 50%; cursor: pointer; border: none; background: #315fca;
        color: white; box-shadow: 0 8px 25px #10233f40;
      }
      button:hover { background: #244ba7; }
      button:focus-visible { outline: 3px solid #315fca; outline-offset: 3px; }
      iframe {
        display: block; width: min(396px, 100vw - 32px); height: min(568px, 100dvh - 110px - env(safe-area-inset-bottom));
        border: none; border-radius: 24px; box-shadow: 0 12px 50px #10233f38, 0 0 0 1px #10233f12;
        margin-bottom: 12px; background: white;
      }
      [hidden], button[aria-expanded="true"] .bubble, button[aria-expanded="false"] .close { display: none; }
      @media (max-height: 480px) {
        iframe { height: calc(100dvh - 32px - env(safe-area-inset-bottom)); margin: 0; }
        button[aria-expanded="true"] { display: none; }
      }
      @media (prefers-reduced-motion: no-preference) {
        button { transition: transform 180ms ease-out; }
        button:hover { transform: translateY(-2px); }
        iframe { animation: open 180ms ease-out; }
        @keyframes open { from { opacity: 0; transform: translateY(8px); } }
      }
    </style>
    <button type="button" aria-label="Open chat" aria-expanded="false" aria-controls="upward-panel">
      <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path class="bubble" d="M7 19H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-7l-5 3zM7 9h10M7 13h6"/>
        <path class="close" d="M6 6l12 12M6 18L18 6"/>
      </svg>
    </button>`
  const button = shadow.querySelector('button')
  const frame = document.createElement('iframe')
  frame.id = 'upward-panel'
  frame.title = 'Knowledge Assistant'
  frame.referrerPolicy = 'no-referrer'
  frame.hidden = true

  function close() {
    frame.hidden = true
    button.setAttribute('aria-expanded', 'false')
    button.setAttribute('aria-label', 'Open chat')
    button.focus({ preventScroll: true })
  }

  frame.addEventListener('load', () => {
    const channel = new MessageChannel()
    channel.port1.onmessage = event => {
      if (event.data === 'close') close()
    }
    frame.contentWindow.postMessage({ type: 'upward:init', config }, url.origin, [channel.port2])
  })
  button.addEventListener('click', () => {
    if (!frame.hidden) return close()
    if (!frame.isConnected) {
      frame.src = url.href
      button.before(frame)
    }
    frame.hidden = false
    button.setAttribute('aria-expanded', 'true')
    button.setAttribute('aria-label', 'Minimize chat')
    frame.focus({ preventScroll: true })
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !frame.hidden) close()
  })
  document.addEventListener('pointerdown', event => {
    if (!frame.hidden && !event.composedPath().includes(host)) close()
  }, true)
  if (document.body) document.body.append(host)
  else document.addEventListener('DOMContentLoaded', () => document.body.append(host), { once: true })
})()
