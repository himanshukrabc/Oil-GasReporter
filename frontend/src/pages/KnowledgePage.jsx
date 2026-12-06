import { useState, useRef, useEffect } from 'react';
import ChatInput from '../components/ChatInput';
import ChatMessage from '../components/ChatMessage';
import { askKnowledge } from '../services/knowledgeService';
import { SUGGESTED_QUERIES } from '../data/knowledge';

export default function KnowledgePage() {
  const [messages, setMessages] = useState([]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView();
  }, [messages]);

  const send = (text) => {
    const reply = askKnowledge(text);
    setMessages((prev) => [
      ...prev,
      { id: `u${prev.length}`, role: 'user', text },
      { id: `a${prev.length}`, role: 'assistant', ...reply },
    ]);
  };

  if (messages.length === 0) {
    return (
      <div className="hero">
        <h1 className="hero-title">Oilsi at Work</h1>
        <ChatInput large onSubmit={send} />
        <div className="suggestions">
          <span>Try</span>
          {SUGGESTED_QUERIES.map((s) => (
            <button key={s} className="suggestion" onClick={() => send(s)}>{s}</button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="chat">
      <div className="chat-scroll">
        <div className="chat-thread">
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
          <div ref={endRef} />
        </div>
      </div>
      <div className="chat-composer">
        <ChatInput onSubmit={send} />
      </div>
    </div>
  );
}
