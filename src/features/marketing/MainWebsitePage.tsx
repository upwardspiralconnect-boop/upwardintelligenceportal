import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Check,
  ChevronDown,
  FileText,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'

import Brand from '@/components/Brand'
import { useAuth } from '@/features/auth/AuthContext'
import LoginPage from '@/features/auth/LoginPage'
import './homepage.css'

const solutions = [
  {
    title: 'Knowledge Assistant',
    description:
      'Give customers accurate answers from your documents, policies and website content.',
    icon: BrainCircuit,
    status: 'Available',
  },
  {
    title: 'Service Assistant',
    description:
      'Guide customers through requests and hand complex questions to your team.',
    icon: MessageSquareText,
    status: 'Coming soon',
  },
  {
    title: 'Appointment Assistant',
    description:
      'Help customers find the right time and prepare for every appointment.',
    icon: Zap,
    status: 'Coming soon',
  },
]

const workflow = [
  {
    step: '01',
    title: 'Add your knowledge',
    description:
      'Upload business documents, policies, FAQs and other source material.',
  },
  {
    step: '02',
    title: 'Shape your assistant',
    description:
      'Define the tone, boundaries and actions that fit your business.',
  },
  {
    step: '03',
    title: 'Help customers instantly',
    description:
      'Give your team and customers a reliable assistant available around the clock.',
  },
]

export default function MainWebsitePage() {
  const { user } = useAuth()
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const listeners = new AbortController()
    const options = { capture: true, signal: listeners.signal }
    const openMenu = () => header.current?.querySelector<HTMLDetailsElement>('details[open]')

    function dismiss(event: Event) {
      const menu = openMenu()
      if (!menu || !(event.target instanceof Element)) return
      // Wait for link activation so a tap can still follow the link.
      if (!menu.contains(event.target) || (event.type === 'click' && event.target.closest('a'))) {
        menu.open = false
      }
    }

    document.addEventListener('pointerdown', dismiss, options)
    document.addEventListener('focusin', dismiss, options)
    document.addEventListener('click', dismiss, options)
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return
      const menu = openMenu()
      if (!menu) return
      menu.open = false
      menu.querySelector('summary')?.focus()
    }, options)
    window.matchMedia('(min-width: 64rem)').addEventListener('change', () => {
      const menu = openMenu()
      if (menu) menu.open = false
    }, options)

    return () => listeners.abort()
  }, [])

  useEffect(() => {
    if (window.location.hash === '#login') {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById('login')?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' })
    }
  }, [])

  return (
    <div className="homepage min-h-screen bg-[#f7f7f2] text-[#10233f]">
      <header ref={header} className="sticky top-0 z-50 border-b border-[#10233f]/10 bg-[#f7f7f2]/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link to="/" aria-label="Upward Intelligence home">
            <Brand variant="header" />
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex" aria-label="Main navigation">
            <details className="group relative">
              <summary className="home-nav-link flex cursor-pointer list-none items-center gap-1.5 hover:text-[#315fca]">
                Solutions
                <ChevronDown size={15} className="motion-safe:transition-transform group-open:rotate-180" />
              </summary>
              <div className="absolute left-1/2 top-10 max-h-[calc(100dvh-5rem)] w-80 -translate-x-1/2 overflow-y-auto rounded-2xl border border-[#10233f]/10 bg-white p-3 shadow-xl">
                {solutions.map((solution) => (
                  <a
                    key={solution.title}
                    href="#solutions"
                    className="flex items-start gap-3 rounded-xl p-3 hover:bg-[#f7f7f2]"
                  >
                    <solution.icon size={18} className="mt-0.5 text-[#315fca]" />
                    <span>
                      <span className="block font-semibold">{solution.title}</span>
                      <span className="mt-1 block text-xs font-normal text-slate-500">
                        {solution.status}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </details>
            <a href="#how-it-works" className="home-nav-link hover:text-[#315fca]">How it works</a>
            <a href="#security" className="home-nav-link hover:text-[#315fca]">Security</a>
            <a href="#about" className="home-nav-link hover:text-[#315fca]">About</a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <Link
                to="/dashboard"
                className="home-action rounded-full bg-[#10233f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#315fca]"
              >
                Open portal
              </Link>
            ) : (
              <>
                <a href="#login" className="home-nav-link px-3 py-2 text-sm font-semibold hover:text-[#315fca]">
                  Sign in
                </a>
                <Link
                  to="/register"
                  className="home-action rounded-full bg-[#10233f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#315fca]"
                >
                  Create account
                </Link>
              </>
            )}
          </div>

          <details className="group relative lg:hidden">
            <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-[#10233f]/15 group-open:bg-white">
              <Menu size={20} className="group-open:hidden" />
              <X size={20} className="hidden group-open:block" />
              <span className="sr-only group-open:hidden">Open navigation</span>
              <span className="sr-only hidden group-open:block">Close navigation</span>
            </summary>
            <nav aria-label="Mobile navigation" className="absolute right-0 top-12 max-h-[calc(100dvh-5rem)] w-72 max-w-[calc(100vw-3rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#10233f]/10 bg-white p-4 shadow-xl">
              <a href="#solutions" className="block rounded-lg px-3 py-3 hover:bg-[#f7f7f2]">Solutions</a>
              <a href="#how-it-works" className="block rounded-lg px-3 py-3 hover:bg-[#f7f7f2]">How it works</a>
              <a href="#security" className="block rounded-lg px-3 py-3 hover:bg-[#f7f7f2]">Security</a>
              <a href="#about" className="block rounded-lg px-3 py-3 hover:bg-[#f7f7f2]">About</a>
              <div className="mt-3 border-t border-slate-100 pt-3">
                {user ? (
                  <Link to="/dashboard" className="block rounded-lg bg-[#10233f] px-4 py-3 text-center font-semibold text-white">
                    Open portal
                  </Link>
                ) : (
                  <>
                    <a href="#login" className="block rounded-lg px-4 py-3 text-center font-semibold">Sign in</a>
                    <Link to="/register" className="mt-2 block rounded-lg bg-[#10233f] px-4 py-3 text-center font-semibold text-white">
                      Create account
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </details>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-16 lg:grid-cols-[1fr_0.9fr] lg:px-10 lg:pb-32 lg:pt-24">
          <div className="flex flex-col justify-center">
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#315fca]">
              <Sparkles size={16} />
              AI built around your business
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Every customer question deserves a clear answer.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Upward Intelligence turns your trusted business knowledge into helpful AI assistants that answer, guide and support customers 24/7.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="home-action inline-flex items-center gap-2 rounded-full bg-[#10233f] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#315fca]"
              >
                Start with Knowledge Assistant
                <ArrowRight size={17} />
              </Link>
              <a
                href="#solutions"
                className="home-action inline-flex items-center rounded-full border border-[#10233f]/20 px-6 py-3.5 text-sm font-semibold hover:border-[#315fca] hover:text-[#315fca]"
              >
                Explore solutions
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              No card required · Set up in minutes · Your data stays yours
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-[#d9e8ff] blur-3xl" />
            <div className="assistant-preview relative rounded-[2rem] border border-[#10233f]/10 bg-white p-5 shadow-[0_24px_80px_rgba(16,35,63,0.13)] sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#315fca] text-white">
                    <Bot size={21} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">Knowledge Assistant</span>
                    <span className="block text-xs text-emerald-600">● Ready to answer</span>
                  </span>
                </div>
                <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#315fca]">Live preview</span>
              </div>
              <div className="space-y-4 py-6">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#10233f] px-4 py-3 text-sm text-white">
                  What documents do I need for a new account?
                </div>
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#f1f4f8] px-4 py-4 text-sm leading-6 text-slate-700">
                  You will need a valid ID, proof of address and your latest tax document. I can also help you prepare the full checklist.
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                <span className="text-sm text-slate-400">Ask another question…</span>
                <span className="ml-auto grid size-8 place-items-center rounded-lg bg-[#315fca] text-white">
                  <ArrowRight size={15} />
                </span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {['Policy.pdf', 'FAQ.docx', 'Website'].map((source) => (
                  <span key={source} className="flex items-center gap-1.5 rounded-lg bg-[#f7f7f2] px-2 py-2 text-[11px] text-slate-600">
                    <FileText size={12} />
                    {source}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#10233f]/10 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 lg:grid-cols-4 lg:px-10">
            {[
              ['24/7', 'Customer availability'],
              ['1 place', 'Trusted source data'],
              ['Fast', 'Answers without searching'],
              ['Human', 'Escalation when needed'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-semibold">{value}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="solutions" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#315fca]">AI assistants for real work</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              One platform. A better experience at every touchpoint.
            </h2>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {solutions.map((solution, index) => (
              <article
                key={solution.title}
                className={`rounded-[1.75rem] border p-7 sm:p-8 ${
                  index === 0
                    ? 'border-[#315fca] bg-[#315fca] text-white'
                    : 'border-[#10233f]/10 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`grid size-12 place-items-center rounded-2xl ${index === 0 ? 'bg-white/15' : 'bg-[#eff6ff] text-[#315fca]'}`}>
                    <solution.icon size={23} />
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${index === 0 ? 'bg-white/15' : 'bg-[#f7f7f2] text-slate-500'}`}>
                    {solution.status}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{solution.title}</h3>
                <p className={`mt-3 leading-7 ${index === 0 ? 'text-blue-100' : 'text-slate-600'}`}>
                  {solution.description}
                </p>
                {index === 0 ? (
                  <Link to="/register" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                    Get started <ArrowRight size={16} />
                  </Link>
                ) : (
                  <span className="mt-8 inline-flex items-center text-sm font-semibold text-slate-400">
                    On the roadmap
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-[#10233f] text-white">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#91b7ff]">How it works</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
                  From source data to helpful answers.
                </h2>
                <p className="mt-6 max-w-md leading-7 text-slate-300">
                  Build a focused assistant without replacing the systems your team already uses.
                </p>
              </div>
              <div className="space-y-4">
                {workflow.map((item) => (
                  <article key={item.step} className="grid gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:grid-cols-[60px_1fr]">
                    <span className="text-sm font-semibold text-[#91b7ff]">{item.step}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p className="mt-2 leading-7 text-slate-300">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="security" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid items-center gap-12 rounded-[2rem] bg-[#e8effd] p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="grid size-14 place-items-center rounded-2xl bg-white text-[#315fca]">
                <ShieldCheck size={28} />
              </span>
              <h2 className="mt-7 text-4xl font-semibold tracking-[-0.035em]">Your knowledge stays under your control.</h2>
              <p className="mt-5 leading-7 text-slate-600">
                Upward Intelligence is designed for practical business use: secure sessions, scoped access and clear boundaries around what your assistant can answer.
              </p>
            </div>
            <ul className="space-y-4">
              {[
                'Session-based account access',
                'Business-specific assistant permissions',
                'Source data separated by workspace',
                'Clear handoff to a human when needed',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl bg-white/70 p-4 text-sm font-medium">
                  <span className="grid size-6 place-items-center rounded-full bg-[#315fca] text-white">
                    <Check size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="border-y border-[#10233f]/10 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#315fca]">Why Upward Intelligence</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
                  Technology should make your business feel more human.
                </h2>
              </div>
              <div className="space-y-6 text-lg leading-8 text-slate-600">
                <p>
                  Your team holds the expertise. Your customers need fast, consistent access to it.
                </p>
                <p>
                  Upward Intelligence gives growing businesses a practical way to organize their knowledge, answer common questions and keep people focused on work that needs a human touch.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid overflow-hidden rounded-[2rem] bg-[#10233f] lg:grid-cols-[1fr_0.82fr]">
            <div className="p-8 text-white sm:p-12 lg:p-16">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#91b7ff]">Your workspace</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
                Put your business knowledge to work.
              </h2>
              <p className="mt-6 max-w-lg leading-7 text-slate-300">
                Sign in to manage your assistants, add source data and give customers better answers.
              </p>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
                <span className="flex items-center gap-2"><Check size={15} /> Secure sign-in</span>
                <span className="flex items-center gap-2"><Check size={15} /> Business workspace</span>
              </div>
            </div>
            <div id="login" className="m-3 scroll-mt-24 rounded-[1.35rem] bg-white p-7 sm:p-10 lg:scroll-mt-36">
              {user ? (
                <div className="flex min-h-80 flex-col justify-center">
                  <h2 className="text-3xl font-bold">Welcome back, {user.businessName}</h2>
                  <p className="mt-3 text-slate-600">Your workspace is ready.</p>
                  <Link
                    to="/dashboard"
                    className="home-action mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-[#315fca] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244bb5]"
                  >
                    Open your portal <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <LoginPage />
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#10233f]/10 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <Brand />
            <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <a href="#solutions" className="home-nav-link hover:text-[#315fca]">Solutions</a>
              <a href="#how-it-works" className="home-nav-link hover:text-[#315fca]">How it works</a>
              <a href="#security" className="home-nav-link hover:text-[#315fca]">Security</a>
              <Link to="/register" className="home-nav-link hover:text-[#315fca]">Create account</Link>
            </nav>
          </div>
          <p className="mt-10 text-xs text-slate-400">© {new Date().getFullYear()} Upward Intelligence. Built to help businesses move forward.</p>
        </div>
      </footer>
    </div>
  )
}
