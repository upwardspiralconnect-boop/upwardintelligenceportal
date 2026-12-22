
import type { LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'

interface ChatbotCardProps {
  name: string
  description: string
  icon: LucideIcon
  available: boolean
  route: string
}

export default function ChatbotCard({
  name,
  description,
  icon: Icon,
  available,
  route,
}: ChatbotCardProps) {

  const navigate = useNavigate()

  return (
    <Card className={`flex flex-col gap-4 p-6 ${
      available
        ? 'border-indigo-300'
        : 'bg-slate-50'
    }`}>

      <div className="flex items-center justify-between">

        <div className={`rounded-xl p-3 ${
          available
            ? 'bg-indigo-50 text-indigo-600'
            : 'bg-slate-100 text-slate-400'
        }`}>
          <Icon size={24} />
        </div>

        <Badge variant="secondary">
          {available ? 'Available' : 'Coming soon'}
        </Badge>

      </div>

      <h3 className="text-lg font-semibold">
        {name}
      </h3>

      <p className="flex-1 text-sm leading-relaxed text-slate-500">
        {description}
      </p>

      <Button
        disabled={!available}
        onClick={() => navigate(route)}
        className={available
          ? 'bg-indigo-600 text-white hover:bg-indigo-700'
          : ''
        }
      >

        {available ? 'View details' : 'Coming soon'}
        {available && <ArrowRight size={16} />}

      </Button>

    </Card>
  )
}
