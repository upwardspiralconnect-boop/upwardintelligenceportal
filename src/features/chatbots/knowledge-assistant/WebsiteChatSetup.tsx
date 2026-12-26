import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import ChatPanel from '../widget/ChatPanel'
import { embedCode, validConfig, type ChatSettings } from '../widget/knowledge'

function loadDraft(tenantId: string, business: string): ChatSettings {
  try {
    const draft = localStorage.getItem(`upward:website-chat:${tenantId}`)
      ?? localStorage.getItem(`upward:public-faq:${tenantId}`)
    const saved: unknown = JSON.parse(draft ?? 'null')
    if (validConfig(saved)) return { name: saved.name, greeting: saved.greeting }
  } catch {
    // Storage may be blocked on shared or private devices.
  }
  return {
    name: business.slice(0, 80),
    greeting: 'Hi! How can I help you today?',
  }
}

export default function WebsiteChatSetup({ business, tenantId }: { business: string; tenantId: string }) {
  const [config, setConfig] = useState(() => loadDraft(tenantId, business))
  const [feedback, setFeedback] = useState('')
  const ready = validConfig(config)
  const snippet = ready ? embedCode(config, window.location.origin) : ''
  const preview = {
    name: config.name.trim() || 'Knowledge Assistant',
    greeting: config.greeting.trim() || 'How can I help?',
  }

  function update(change: Partial<ChatSettings>) {
    setConfig({ ...config, ...change })
    setFeedback('')
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet)
    } catch {
      setFeedback('Select the code below and copy it manually.')
      return
    }
    try {
      localStorage.setItem(`upward:website-chat:${tenantId}`, JSON.stringify(config))
      setFeedback('Copied. This version is saved in this browser.')
    } catch {
      setFeedback('Copied. Storage is blocked, so keep a copy of this code.')
    }
  }

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-2">
      <div className="min-w-0 space-y-6">
        <Card className="gap-5 p-6">
          <h2 className="text-xl font-semibold">Website chat</h2>
          <label className="space-y-2 font-medium">
            Assistant Name
            <Input className="mt-2 font-normal" value={config.name} maxLength={80}
              onChange={event => update({ name: event.target.value })} />
          </label>
          <label className="font-medium">
            Welcome Message
            <Input className="mt-2 font-normal" value={config.greeting} maxLength={240}
              onChange={event => update({ greeting: event.target.value })} />
          </label>
        </Card>

        <Card className="gap-3 p-6">
          <h2 className="text-xl font-semibold">Add to your website</h2>
          <ol className="list-decimal space-y-1.5 pl-5 leading-6 text-slate-600">
            <li>Copy the embed code below.</li>
            <li>Paste it once before <code>&lt;/body&gt;</code> in your website template or in your site’s custom footer HTML.</li>
            <li>Publish your site and open the chat button in the bottom-right corner to check the welcome message.</li>
          </ol>
          {snippet ? (
            <textarea readOnly aria-label="Website embed code" rows={4} value={snippet}
              onFocus={event => event.target.select()}
              className="w-full rounded-lg border bg-slate-50 p-3 font-mono text-xs break-all" />
          ) : (
            <p role="status" className="text-sm text-slate-500">
              Enter an assistant name and welcome message to get your code.
            </p>
          )}
          <Button disabled={!ready} className="bg-[#315fca] text-white hover:bg-[#244ba7]" onClick={copy}>
            {feedback.startsWith('Copied') ? <Check /> : <Copy />} Copy embed code
          </Button>
          <p role="status" className="text-xs leading-5 text-slate-500">
            {feedback || 'Copying saves a draft in this browser. Replace the code on your site to publish changes.'}
          </p>
        </Card>
      </div>
      <aside className="min-w-0 self-start lg:sticky lg:top-6">
        <ChatPanel key={JSON.stringify(preview)} config={preview} />
        <p className="mt-5 text-center text-sm leading-6 text-slate-500">
          Visitors see this greeting when they open the chat. Automated answers are not connected yet.
        </p>
      </aside>
    </div>
  )
}
