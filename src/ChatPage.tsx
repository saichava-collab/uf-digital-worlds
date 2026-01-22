// src/ChatPage.tsx
import React, { useEffect, useRef, useState } from "react";

export type Role = "user" | "assistant";
export type Msg = { id: string; role: Role; content: string };

type ChatSummary = {
  id: string;
  title: string;
  messages?: Msg[];
};

type Props = {
  chats: ChatSummary[];
  currentChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;

  messages: Msg[];
  onMessagesChange: (msgs: Msg[]) => void;

  model: string;
  setModel: (v: string) => void;
  temperature: number;
  setTemperature: (v: number) => void;
  system: string;
  setSystem: (v: string) => void;
  onBack?: () => void;
};

export default function ChatPage({
  chats,
  currentChatId,
  onSelectChat,
  onNewChat,
  messages,
  onMessagesChange,
  model,
  setModel,
  temperature,
  setTemperature,
  system,
  setSystem,
  onBack,
}: Props) {
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll when messages change
  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content) return;

    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? (crypto as any).randomUUID()
        : Math.random().toString(36).slice(2);

    const userMsg: Msg = { id: id + "-u", role: "user", content };
    const assistantMsg: Msg = {
      id: id + "-a",
      role: "assistant",
      content: `You said: "${content}". (demo reply — model: ${model}, temp: ${temperature.toFixed(
        1
      )})`,
    };

    const newMessages = [...messages, userMsg, assistantMsg];
    onMessagesChange(newMessages);
    setInput("");
  }

  return (
    <div className="page">
      {/* LEFT SIDEBAR */}
      <aside className="side-nav">
        <div className="side-nav-header">
          <div className="side-title">Chats</div>
          <button className="side-new-chat" onClick={onNewChat}>
            + New chat
          </button>
        </div>

        <div className="side-section">
          <div className="side-section-title">Chat history</div>
          {chats.map((chat) => (
            <button
              key={chat.id}
              className={
                "side-chat" +
                (chat.id === currentChatId ? " active" : "")
              }
              onClick={() => onSelectChat(chat.id)}
            >
              {chat.title || "Untitled chat"}
            </button>
          ))}
        </div>

        <div className="side-section">
          <div className="side-section-title">Model</div>
          <select
            className="side-model-select"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            <option value="claude-3-haiku">claude-3-haiku</option>
            <option value="claude-3-sonnet">claude-3-sonnet</option>
            <option value="claude-3.5-haiku">claude-3.5-haiku</option>
            <option value="claude-3.5-sonnet">claude-3.5-sonnet</option>
            <option value="claude-3.5-sonnet-v2">claude-3.5-sonnet-v2</option>
            <option value="claude-3.7-sonnet">claude-3.7-sonnet</option>
            <option value="claude-3.7-sonnet-thinking">
              claude-3.7-sonnet-thinking
            </option>
            <option value="claude-4-sonnet-thinking">
              claude-4-sonnet-thinking
            </option>
            <option value="codestral-22b">codestral-22b</option>
            <option value="command-r">command-r</option>
            <option value="command-r-plus">command-r-plus</option>
            <option value="gemini-1.5-flash">gemini-1.5-flash</option>
            <option value="gemini-1.5-pro">gemini-1.5-pro</option>
            <option value="gemini-2.0-flash">gemini-2.0-flash</option>
            <option value="gemini-2.5-pro">gemini-2.5-pro</option>
            <option value="gemma-3-27b">gemma-3-27b</option>
          </select>
        </div>

        
      </aside>

      {/* MAIN CHAT COLUMN */}
      <div className="main-column">
        <header className="page-top">
          <div
            className="brand"
            style={{ cursor: onBack ? "pointer" : "default" }}
            onClick={onBack}
          >
            <span className="brand-uf">UF DIGITAL</span> WORLDS GPT
          </div>
          {onBack && (
            <button className="ghost-btn small" onClick={onBack}>
              Back to home
            </button>
          )}
        </header>

        <div className="chips">
          {[
            "Create matching questions for this topic",
            "Give me a quiz with answers",
            "Walk me through a case study",
            "Generate practice questions for revision",
          ].map((t) => (
            <button
              key={t}
              onClick={() => send(t)}
              className="chip"
            >
              {t}
            </button>
          ))}
        </div>

        <div className="msg-wrap" ref={listRef}>
          {messages.map((m) => (
            <div
              key={m.id}
              className={`bubble ${m.role}`}
            >
              <div className="bubble-author">
                {m.role === "user" ? "You" : "UF WORLDS GPT"}
              </div>
              <div className="bubble-text">{m.content}</div>
            </div>
          ))}
        </div>

        <footer className="composer">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Message UF WORLDS GPT…"
          />
          <button onClick={() => send()} disabled={!input.trim()}>
            Send
          </button>
        </footer>
      </div>
    </div>
  );
}
