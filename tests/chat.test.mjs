import assert from 'node:assert/strict'
import test from 'node:test'
import { embedCode, findAnswer, sample, validConfig } from '../src/features/chatbots/widget/knowledge.ts'

test('the interactive sample supports a follow-up and a source question', () => {
  assert.equal(findAnswer('Show me the full checklist!', sample.faqs), sample.faqs[1].answer)
  assert.equal(findAnswer('Proof of address?', sample.faqs), sample.faqs[3].answer)
})

test('only returns answers from the current public FAQ', () => {
  const faqs = [
    { question: 'What are your opening hours?', answer: '9 to 5' },
    { question: 'What are your holiday hours?', answer: 'Closed' },
  ]
  assert.equal(findAnswer('OPENING hours', faqs), '9 to 5')
  assert.equal(findAnswer('hours', faqs), undefined)
  assert.equal(findAnswer('proof of address', faqs), undefined)
  assert.equal(findAnswer('?!', faqs), undefined)
})

test('new embeds need only a name and greeting and never include old answers', () => {
  const settings = { name: 'Support', greeting: 'Welcome!' }
  assert(validConfig(settings))
  assert(!validConfig({ ...settings, name: ' ' }))
  assert(!validConfig({ ...settings, greeting: '' }))
  assert(!validConfig({ name: 'Support' }))
  const code = embedCode({ ...settings, faqs: sample.faqs }, 'https://upwardintelligence.dev')
  assert.equal(code, `<script async src="https://upwardintelligence.dev/widget.js" data-chat='${JSON.stringify(settings)}'></script>`)
})

test('rejects empty, duplicate, malformed or oversized legacy FAQs', () => {
  assert(validConfig(sample))
  const entry = sample.faqs[0]
  for (const faqs of [[], [null], [entry, { ...entry, question: entry.question.toLowerCase().slice(0, -1) }],
    [{ ...entry, answer: '  ' }], [{ ...entry, question: '...' }], Array(21).fill(entry)]) {
    assert.equal(validConfig({ ...sample, faqs }), false)
  }
})

test('the installer keeps markup, apostrophes and Unicode inside a single data attribute', () => {
  const config = { ...sample, name: "Sam's <Cafe> & Co — ☕ </script><script>" }
  const code = embedCode(config, 'https://upwardintelligence.dev')
  assert.match(code, /^<script async src="https:\/\/upwardintelligence\.dev\/widget\.js" data-chat='[^'<>]+'><\/script>$/)
  assert.ok(code.includes('Sam&#39;s &lt;Cafe&gt; &amp; Co &#8212; &#9749;'))
})
