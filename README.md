# ChatGPT‑Edu UI (Front‑End)

A clean, production‑ready **ChatGPT‑style React front‑end** for student use.  
It talks to a single endpoint: `POST /api/chat` returning `{ message: { role, content } }`.

## Quick Start

```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev

# 3) Open the URL printed in your terminal (usually http://localhost:5173)
```

> By default, the client calls `/api/chat` on the **same origin**.  
> If your backend lives elsewhere, set `VITE_API_BASE` in a `.env` file:
>
> ```
> VITE_API_BASE=https://your-backend.example.com
> ```

## API Contract

- **Request**: `POST /api/chat`
```json
{
  "messages": [{ "role": "user|assistant|system", "content": "..." }],
  "model": "gpt-4o-mini",
  "temperature": 0.7,
  "system": "optional system prompt"
}
```
- **Response**:
```json
{ "message": { "role": "assistant", "content": "..." } }
```

## Customize

- Edit default **system prompt** in `App.tsx` for your course or domain.
- Add starter prompts in `Sidebar.tsx`.
- Theme via Tailwind in `src/index.css` and components.
- Swap/extend models in `TopBar.tsx` dropdown.

## Build
```bash
npm run build
npm run preview
```

---

### Folder Structure
```
chatgpt-edu-ui/
  src/
    api.ts           # API client
    App.tsx          # Main App
    Chat.tsx         # Conversation view
    Sidebar.tsx      # Prompt templates
    TopBar.tsx       # Model/system controls
    Markdown.tsx     # Markdown renderer
    components.tsx   # UI atoms
    utils.ts         # helpers
    main.tsx, index.css
  index.html
  package.json
  tailwind.config.js
  postcss.config.js
  tsconfig.json
  vite.config.ts
```

Happy building!
