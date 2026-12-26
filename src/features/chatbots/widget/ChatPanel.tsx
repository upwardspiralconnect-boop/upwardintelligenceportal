import { ArrowRight, Bot, FileText, RotateCcw, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { findAnswer, sample, type ChatConfig, type Entry } from './knowledge'

interface ChatPanelProps {
  config?: ChatConfig
  onClose?: () => void
}

const sampleTopics = ['Policy.pdf', 'FAQ.docx', 'Website']

export default function ChatPanel({ config = sample, onClose }: ChatPanelProps) {
  const [draft, setDraft] = useState('')
  const [turns, setTurns] = useState<Entry[]>([])
  const log = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const demo = config === sample
  const faqs = config.faqs ?? []
  const status = faqs.length === 0 ? 'Welcome' : demo && onClose ? 'Sample answers' : 'Ready to answer'

  useEffect(() => {
    const el = log.current
    if (el) el.scrollTop = turns.length ? el.scrollHeight : 0
  }, [turns])

  function ask(question: string) {
    if (!question) return
    const answer = findAnswer(question, faqs)
      ?? (/^(hi|hello|hey)[!. ]*$/i.test(question)
        ? config.greeting
        : faqs.length
          ? 'I couldn’t find that in my answers. Try a suggested question or contact the team directly.'
          : 'I can’t answer questions yet. Please contact the team directly for help.')
    setTurns(previous => [...previous.slice(-49), { question, answer }])
    setDraft('')
  }

  function send(event: FormEvent) {
    event.preventDefault()
    ask(draft.trim())
    field.current?.focus({ preventScroll: true })
  }

  return (
    <div className={`flex min-w-0 flex-col bg-white text-[#10233f] ${onClose
      ? 'h-dvh p-4 sm:p-5'
      : 'assistant-preview relative rounded-[2rem] border border-[#10233f]/10 p-5 shadow-[0_24px_80px_rgba(16,35,63,0.13)] sm:p-7'}`}>
      <div className="flex shrink-0 items-center gap-2 border-b border-slate-100 pb-4 sm:gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#315fca] text-white">
          <Bot size={21} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold" title={config.name}>{config.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />{status}
          </p>
        </div>
        {turns.length > 0 ? (
          <button type="button" aria-label="Restart chat" title="Restart chat"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-slate-500 hover:bg-slate-100"
            onClick={() => { setTurns([]); setDraft(''); field.current?.focus({ preventScroll: true }) }}>
            <RotateCcw size={17} />
          </button>
        ) : !onClose && (
          <span className="hidden rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#315fca] min-[420px]:block">Live preview</span>
        )}
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close chat"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-slate-100">
            <X size={20} />
          </button>
        )}
      </div>
      <div ref={log} role="log" aria-label="Conversation" aria-live="polite" tabIndex={0}
        className={`min-h-0 space-y-4 overflow-y-auto overscroll-contain py-5 text-sm wrap-anywhere focus-visible:outline-blue-500 ${onClose ? 'flex-1' : 'h-60 sm:h-52'}`}>
        {!demo && <p className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#f1f4f8] px-4 py-3 leading-6 text-slate-700">{config.greeting}</p>}
        {(demo ? [sample.faqs[0], ...turns] : turns).map((turn, index) => (
          <div key={index} className="space-y-4">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#10233f] px-4 py-3 text-white">
              <span className="sr-only">You: </span>{turn.question}
            </p>
            <p className="w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-[#f1f4f8] px-4 py-3 leading-6 whitespace-pre-line text-slate-700">
              <span className="sr-only">Assistant: </span>{turn.answer}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 py-2 pr-2 pl-3 focus-within:border-[#315fca] focus-within:ring-2 focus-within:ring-blue-100">
        <input ref={field} type="text" value={draft} maxLength={500} autoComplete="off"
          onChange={event => setDraft(event.target.value)} aria-label="Ask a question"
          placeholder={demo || turns.length ? 'Ask another question…' : 'Ask a question…'}
          className="min-w-0 flex-1 text-base outline-none placeholder:text-slate-500 sm:text-sm" />
        <button type="submit" aria-label="Send message" disabled={!draft.trim()}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg bg-[#315fca] text-white hover:bg-[#244ba7] disabled:cursor-default">
          <ArrowRight size={18} />
        </button>
      </form>
      {faqs.length > 0 && (
        <div aria-label="Suggested questions" role="group"
          className={demo ? 'mt-5 grid grid-cols-3 gap-2' : 'mt-3 grid max-h-32 min-h-0 gap-1.5 overflow-y-auto overscroll-contain'}>
          {(demo ? faqs.slice(0, 3) : faqs).map((item, index) => (
            <button key={index} type="button" title={item.question} onClick={() => ask(item.question)}
              className={`flex min-w-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#f7f7f2] p-2 text-left text-slate-600 hover:bg-blue-50 hover:text-[#315fca] motion-safe:transition-colors ${demo ? 'text-[11px]' : 'text-xs'}`}>
              {demo ? <FileText size={12} className="hidden shrink-0 min-[400px]:block" /> : <ArrowRight size={14} className="shrink-0" />}
              <span className="wrap-anywhere">{demo ? sampleTopics[index] : item.question}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
