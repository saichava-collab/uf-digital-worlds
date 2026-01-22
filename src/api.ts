export type Message = { role: 'user' | 'assistant' | 'system'; content: string }
export type ChatRequest = {
  messages: Message[]
  model: string
  temperature: number
  system?: string
}
export type ChatResponse = { message: Message }

const API_BASE = import.meta.env.VITE_API_BASE || '' 
export async function sendChat(req: ChatRequest): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`API ${res.status}: ${text}`)
  }
  return res.json()
}
