import { useEffect, useMemo, useRef } from 'react'
import { Message } from './api'
import { Markdown } from './Markdown'

export function ChatView({ messages }: { messages: Message[] }) {
  const bottomRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  return (
    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
      {messages.map((m, i) => (
        <Bubble key={i} role={m.role}><Markdown text={m.content} /></Bubble>
      ))}
      <div ref={bottomRef} />
    </div>
  )
}

function Bubble({ role, children }:{ role: Message['role'], children: React.ReactNode }) {
  const isUser = role === 'user'
  const base = "max-w-3xl rounded-2xl px-4 py-3"
  const cls = isUser ? "bg-blue-600 text-white ml-auto" : role === 'system' ? "bg-gray-100 text-gray-700" : "bg-white border"
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`${base} ${cls}`}>{children}</div>
    </div>
  )
}
