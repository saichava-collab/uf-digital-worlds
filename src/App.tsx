// src/App.tsx
import React, { useState, useEffect } from "react";
import "./index.css";
import "./App.css";
import ChatPage, { Msg } from "./ChatPage";

type Chat = {
  id: string;
  title: string;
  messages: Msg[];
};

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? (crypto as any).randomUUID()
    : Math.random().toString(36).slice(2);
}

const WELCOME_MESSAGE: Msg = {
  id: "welcome",
  role: "assistant",
  content: "Hi! I'm UF DIGITAL WORLDS GPT, How can I help you today?",
};

export default function App() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

  const [model, setModel] = useState("claude-3.5-sonnet");
  const [temperature, setTemperature] = useState(0.7);
  const [system, setSystem] = useState(
   "You encouraging."
  );

  // Initialize chats from localStorage on first load
  useEffect(() => {
    try {
      const saved = localStorage.getItem("dw-gpt-chats");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setChats(parsed);
          setCurrentChatId(parsed[0].id);
          return;
        }
      }
    } catch (err) {
      console.error("Failed to load chats from localStorage", err);
    }

    // No saved chats create a default one
    const id = newId();
    const initialChat: Chat = {
      id,
      title: "Welcome",
      messages: [WELCOME_MESSAGE],
    };
    setChats([initialChat]);
    setCurrentChatId(id);
  }, []);

  //Save chats to lS
  useEffect(() => {
    try {
      localStorage.setItem("dw-gpt-chats", JSON.stringify(chats));
    } catch (err) {
      console.error("Failed to save chats to lS", err);
    }
  }, [chats]);

  const currentChat = chats.find((c) => c.id === currentChatId) || null;

  // Create new chat and switch to it
  function handleNewChat() {
    const id = newId();
    const newChat: Chat = {
      id,
      title: "New chat",
      messages: [WELCOME_MESSAGE],
    };
    setChats((prev) => [...prev, newChat]);
    setCurrentChatId(id);
    setShowChat(true);
  }

  function handleMessagesChange(newMessages: Msg[]) {
    if (!currentChatId) return;

    const firstUserMsg = newMessages.find((m) => m.role === "user");

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === currentChatId
          ? {
              ...chat,
              messages: newMessages,
              title: firstUserMsg
                ? (firstUserMsg.content || "").slice(0, 40)
                : chat.title,
            }
          : chat
      )
    );
  }

  // Clicking on Start chatting 
  function handleStartChat() {
    if (!currentChatId && chats.length > 0) {
      setCurrentChatId(chats[0].id);
    } else if (!currentChatId && chats.length === 0) {
      handleNewChat();
      return;
    }
    setShowChat(true);
  }

  //CHATV
  if (showChat && currentChat) {
    return (
      <ChatPage
        chats={chats}
        currentChatId={currentChatId}
        onSelectChat={(id) => {
          setCurrentChatId(id);
          setShowChat(true);
        }}
        onNewChat={handleNewChat}
        messages={currentChat.messages}
        onMessagesChange={handleMessagesChange}
        model={model}
        setModel={setModel}
        temperature={temperature}
        setTemperature={setTemperature}
        system={system}
        setSystem={setSystem}
        onBack={() => setShowChat(false)}
      />
    );
  }

  //LANDINGPV
  return (
    <div className="front-wrap">
      <header className="front-nav">
        <div className="brand">
          <span className="brand-uf">UF DIGITAL</span> WORLDS GPT
        </div>
        <button className="front-nav-btn" onClick={handleStartChat}>
          Start Chatting
        </button>
      </header>

      <main className="front-main">
        <section className="front-hero">
          <div className="pill">AI Tutor • UF Digital Worlds</div>
          <h1>
            Your AI companion for <span>learning, coding, and creativity.</span>
          </h1>
          <p className="sub">
            Ask questions about classes, get help with code, summarize docs,
            and more — all in a UF-themed interface.
          </p>

          <div className="cta">
            <button className="primary" onClick={handleStartChat}>
              Start chatting →
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
