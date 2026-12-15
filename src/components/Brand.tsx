import { TrendingUp } from 'lucide-react'

export default function Brand() {
  return (
    <div className="flex items-center gap-3">

      <div className="rounded-xl bg-indigo-600 p-2 text-white">
        <TrendingUp size={24} />
      </div>

      <span className="text-lg font-semibold tracking-tight">
        Upward Intelligence
      </span>

    </div>
  )
}