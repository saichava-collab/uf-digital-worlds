import { marked } from 'marked'

export function Markdown({ text }: { text: string }) {
  const html = marked.parse(text, { breaks: true }) as string
  return <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
}
