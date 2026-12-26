export interface Entry {
  question: string
  answer: string
}

export interface ChatSettings {
  name: string
  greeting: string
}

// Older installed snippets include their own public answers.
export interface ChatConfig extends ChatSettings {
  faqs?: Entry[]
}

export const sample = {
  name: 'Knowledge Assistant',
  greeting: 'Try a question about this sample account policy.',
  faqs: [
    {
      question: 'What documents do I need for a new account?',
      answer: 'You will need a valid ID, proof of address and your latest tax document. I can also help you prepare the full checklist.',
    },
    {
      question: 'What is the full checklist?',
      answer: 'Gather a photo ID, a recent proof of address and your latest tax document. Check that your name matches across all three before submitting them.',
    },
    {
      question: 'How do I submit documents on the website?',
      answer: 'In this example, sign in on the website, open your application and choose “Upload documents”. Keep personal documents out of this chat.',
    },
    {
      question: 'What counts as proof of address?',
      answer: 'This sample policy accepts a recent utility bill or bank statement showing your name and current address.',
    },
  ],
} satisfies ChatConfig

const maxEntries = 20
export const validConfig = (value: unknown): value is ChatConfig => {
  const config = value as Partial<ChatConfig> | null
  const valid = (text: unknown, max: number) =>
    typeof text === 'string' && text.trim().length > 0 && text.length <= max
  if (!config || !valid(config.name, 80) || !valid(config.greeting, 240)) return false
  if (config.faqs === undefined) return true
  return Array.isArray(config.faqs) && config.faqs.length > 0 && config.faqs.length <= maxEntries
    && config.faqs.every(item => valid(item?.question, 160) && valid(item?.answer, 1200) && normalize(item.question))
    && !hasDuplicateQuestions(config.faqs)
}

function normalize(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()
}

function hasDuplicateQuestions(faqs: Entry[]) {
  const questions = faqs.map(item => normalize(item.question)).filter(Boolean)
  return new Set(questions).size !== questions.length
}

const stopWords = new Set('a an and are can could do does for give help how i is it me my need of on please tell the to what when where which with would you your'.split(' '))

function terms(text: string) {
  return new Set(normalize(text).split(' ').filter(word => word && !stopWords.has(word)))
}

// Only return approved text. Ambiguous matches should prompt the visitor to choose.
export function findAnswer(input: string, faqs: Entry[]) {
  const query = normalize(input)
  if (!query) return
  const exact = faqs.find(item => normalize(item.question) === query)
  if (exact) return exact.answer
  const words = terms(input)
  if (!words.size) return
  let best = 0
  let answer: string | undefined
  for (const item of faqs) {
    const keywords = terms(item.question)
    const matches = [...words].filter(word => keywords.has(word)).length
    if (matches < Math.ceil(words.size * 0.6)) continue
    const score = matches / (words.size + keywords.size - matches)
    if (score === best) answer = undefined
    if (score > best) {
      best = score
      answer = item.answer
    }
  }
  return answer
}

export function embedCode({ name, greeting }: ChatSettings, origin: string) {
  const encoded = JSON.stringify({ name, greeting })
    .replaceAll('&', '&amp;').replaceAll("'", '&#39;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replace(/[^\x20-\x7e]/gu, char => `&#${char.codePointAt(0)};`)
  return `<script async src="${origin}/widget.js" data-chat='${encoded}'></script>`
}
