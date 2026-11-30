import { useState, type FormEvent } from 'react';
import type { ChatMessage } from '../types';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'kronos',
    text: 'Hello. I am Kronos, your home keeper. How can I help you today?',
    timestamp: 'Just now',
  },
];

export function KronosChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const replyMsg: ChatMessage = {
      id: String(Date.now() + 1),
      sender: 'kronos',
      text: `Received: "${trimmed}". Backend integration pending.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  return (
    <section className="panel chat-panel" aria-label="Kronos Chat">
      <div className="panel-header">
        <h2>Kronos Chat</h2>
        <span className="badge">Online</span>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
            <div className="chat-meta">
              <strong>{msg.sender === 'kronos' ? 'Kronos' : 'You'}</strong>
              <span>{msg.timestamp}</span>
            </div>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Kronos..."
          aria-label="Message Kronos"
        />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
