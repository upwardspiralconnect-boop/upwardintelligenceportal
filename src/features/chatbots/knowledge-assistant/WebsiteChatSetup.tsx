import { Check, Copy, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import ChatPanel from '../widget/ChatPanel'
import { embedCode, hasDuplicateQuestions, maxEntries, validConfig, type ChatConfig, type Entry } from '../widget/knowledge'

function loadDraft(key: string, business: string): ChatConfig {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (validConfig(saved)) return saved
  } catch {
    // Storage may be blocked on shared or private devices.
  }
  return {
    name: business.slice(0, 80),
    greeting: 'Hi! How can I help you today?',
    faqs: [{ question: '', answer: '' }],
  }
}

export default function WebsiteChatSetup({ business, tenantId }: { business: string; tenantId: string }) {
  const key = `upward:public-faq:${tenantId}`
  const [config, setConfig] = useState(() => loadDraft(key, business))
  const [feedback, setFeedback] = useState('')
  const duplicate = hasDuplicateQuestions(config.faqs)
  const ready = validConfig(config)
  const snippet = ready ? embedCode(config, window.location.origin) : ''
  const preview = {
    name: config.name.trim() || 'Knowledge Assistant',
    greeting: config.greeting.trim() || 'How can I help?',
    faqs: config.faqs.filter(item => item.question.trim() && item.answer.trim()),
  }

  function update(change: Partial<ChatConfig>) {
    setConfig({ ...config, ...change })
    setFeedback('')
  }

  function editEntry(index: number, change: Partial<Entry>) {
    update({ faqs: config.faqs.map((item, i) => i === index ? { ...item, ...change } : item) })
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet)
    } catch {
      setFeedback('Select the code below and copy it manually.')
      return
    }
    try {
      localStorage.setItem(key, JSON.stringify(config))
      setFeedback('Copied. This version is saved in this browser.')
    } catch {
      setFeedback('Copied. Storage is blocked, so keep a copy of this code.')
    }
  }

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-2">
      <div className="min-w-0 space-y-6">
        <Card className="gap-5 p-6">
          <div>
            <h2 className="text-xl font-semibold">Website chat</h2>
            <p className="mt-1 leading-6 text-slate-600">
              Add public questions and answers for visitors. Try a question in the live preview.
            </p>
          </div>
          <label className="space-y-2 font-medium">
            Assistant name
            <Input className="mt-2 font-normal" value={config.name} maxLength={80}
              onChange={event => update({ name: event.target.value })} />
          </label>
          <label className="font-medium">
            Welcome message
            <Input className="mt-2 font-normal" value={config.greeting} maxLength={240}
              onChange={event => update({ greeting: event.target.value })} />
          </label>
          {config.faqs.map((item, index) => (
            <div key={index} className="space-y-3 border-t pt-4">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor={`question-${index}`} className="font-medium">Question {index + 1}</label>
                {config.faqs.length > 1 && (
                  <Button variant="ghost" size="icon-sm" aria-label={`Remove question ${index + 1}`}
                    onClick={() => update({ faqs: config.faqs.filter((_, i) => i !== index) })}>
                    <Trash2 size={15} />
                  </Button>
                )}
              </div>
              <Input id={`question-${index}`} value={item.question} maxLength={160}
                placeholder="What are your opening hours?"
                onChange={event => editEntry(index, { question: event.target.value })} />
              <label className="block font-medium" htmlFor={`answer-${index}`}>Answer {index + 1}</label>
              <textarea id={`answer-${index}`} rows={3} maxLength={1200} value={item.answer}
                placeholder="Enter the answer visitors should see."
                className="block w-full rounded-lg border px-3 py-2 text-base focus-visible:outline-blue-500 sm:text-sm"
                onChange={event => editEntry(index, { answer: event.target.value })} />
            </div>
          ))}
          <Button variant="outline" disabled={config.faqs.length >= maxEntries}
            onClick={() => update({ faqs: [...config.faqs, { question: '', answer: '' }] })}>
            <Plus /> Add question
          </Button>
        </Card>

        <Card className="gap-3 p-6">
          <h2 className="text-xl font-semibold">Add to your website</h2>
          <p className="leading-6 text-slate-600">
            Paste the code once before <code>&lt;/body&gt;</code> in your site template.
            Replace it after editing answers. Anyone can read the text in this code.
          </p>
          {snippet ? (
            <textarea readOnly aria-label="Website embed code" rows={4} value={snippet}
              onFocus={event => event.target.select()}
              className="w-full rounded-lg border bg-slate-50 p-3 font-mono text-xs break-all" />
          ) : (
            <p role="status" className="text-sm text-slate-500">
              {duplicate ? 'Use a different question for each answer.' : 'Fill in the name, welcome message and each question and answer to get your code.'}
            </p>
          )}
          <Button disabled={!ready} className="bg-[#315fca] text-white hover:bg-[#244ba7]" onClick={copy}>
            {feedback.startsWith('Copied') ? <Check /> : <Copy />} Copy embed code
          </Button>
          <p role="status" className="text-xs leading-5 text-slate-500">
            {feedback || 'Copying saves a draft in this browser only. Never include private information or API keys.'}
          </p>
        </Card>
      </div>
      <aside className="min-w-0 self-start lg:sticky lg:top-6">
        <ChatPanel key={JSON.stringify(preview)} config={preview} />
        <p className="mt-5 text-center text-sm leading-6 text-slate-500">
          The chat matches typed questions to your public answers. Editing them restarts the preview.
        </p>
      </aside>
    </div>
  )
}
