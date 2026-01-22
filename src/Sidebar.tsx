import { Pill, Panel } from './components'
import { Message } from './api'

const templates = [
  { title: 'Explain a concept', prompt: 'Explain.' },
  { title: 'Study quiz', prompt: 'Generate semiconductor basics.' },
  { title: 'Refactor code', prompt: 'Refactor readable:' },
  { title: 'Summarize', prompt: 'Summarize points.' },
]

export function Sidebar({ onUseTemplate }: { onUseTemplate: (p: string) => void }) {
  return (
    <aside className="w-80 p-3 hidden md:block">
      <Panel className="p-4 space-y-3">
        <h2 className="text-lg font-semibold">Starter Prompts</h2>
        <div className="flex flex-wrap gap-2">
          {templates.map(t => (
            <Pill key={t.title} onClick={() => onUseTemplate(t.prompt)}>{t.title}</Pill>
          ))}
        </div>
        <div className="pt-2 text-xs text-gray-500">
          Tip: You can set a system prompt and model from the top bar.
        </div>
      </Panel>
    </aside>
  )
}
