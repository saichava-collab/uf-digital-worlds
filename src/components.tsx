import { ReactNode } from 'react'
import { cn } from './utils'

export function Panel({ className, children }: { className?: string, children: ReactNode }) {
  return <div className={cn("rounded-2xl bg-white shadow-sm border border-gray-200", className)}>{children}</div>
}

export function Pill({ children, onClick }: { children: ReactNode, onClick?: () => void }) {
  return <button onClick={onClick} className="px-3 py-1 rounded-full border text-sm hover:bg-gray-50">{children}</button>
}
