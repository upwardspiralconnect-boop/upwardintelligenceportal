
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'

import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export default function KnowledgeAssistantPage() {
  const [name, setName] = useState('')
  const [website, setWebsite] = useState('')
  const [saved, setSaved] = useState(false)

  return (
    <div className="max-w-3xl">

      <Link
        to="/dashboard"
        className="flex items-center gap-2 text-sm text-indigo-600"
      >
        <ArrowLeft size={16} />
        Back to dashboard
      </Link>

      <h1 className="mt-6 text-3xl font-bold">
        Knowledge Assistant
      </h1>

      <p className="mt-2 text-slate-500">
        Configure your website chatbot.
      </p>

      <div className="my-8 grid grid-cols-4 gap-3">

        {['Details', 'Knowledge', 'Test', 'Deploy'].map(
          (step, index) => (
            <div
              key={step}
              className={`border-t-4 pt-3 text-sm ${
                index === 0
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-slate-200 text-slate-400'
              }`}
            >
              {index + 1}. {step}
            </div>
          )
        )}

      </div>

      <Card className="p-6">

        <h2 className="text-xl font-semibold">
          Assistant details
        </h2>

        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault()
            setSaved(true)
          }}
        >

          <div className="space-y-2">

            <Label htmlFor="name">
              Chatbot name
            </Label>

            <Input
              id="name"
              placeholder="My Business Assistant"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setSaved(false)
              }}
              required
            />

          </div>

          <div className="space-y-2">

            <Label htmlFor="website">
              Business website
            </Label>

            <Input
              id="website"
              type="url"
              placeholder="https://yourbusiness.com"
              value={website}
              onChange={(e) => {
                setWebsite(e.target.value)
                setSaved(false)
              }}
              required
            />

          </div>

          <Button
            type="submit"
            className="bg-indigo-600 text-white"
          >
            Confirm details
          </Button>

          {saved && (
            <p role="status" className="text-sm text-green-700">
              Details confirmed for this preview.
              Backend integration is pending.
            </p>
          )}

        </form>

      </Card>

    </div>
  )
}
