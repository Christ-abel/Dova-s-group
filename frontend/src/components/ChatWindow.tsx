import React, { useContext, useRef, useEffect } from 'react';
import { ChatContext } from '../context/ChatContext';
import MessageBubble from './MessageBubble';
import InputBar from './InputBar';

export default function ChatWindow() {
  const context = useContext(ChatContext);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  if (!context) throw new Error('ChatWindow must be inside ChatProvider');

  const { messages, isLoading, sendMessage } = context;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>Northstar Support Assistant</h1>
        <p style={{ margin: '5px 0 0', fontSize: '14px', opacity: 0.9 }}>Ask about orders, returns, or stock availability</p>
      </div>

      <div style={styles.messageArea}>
        {messages.length === 0 && (
          <div style={styles.emptyState}>
            <p style={{ fontSize: '18px', fontWeight: '500' }}>👋 How can we help you today?</p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
              <li style={styles.suggestion} onClick={() => sendMessage("Where is order #123456?")}>Where's my order #123456?</li>
              <li style={styles.suggestion} onClick={() => sendMessage("How do I return RET-001?")}>How do I return RET-001?</li>
              <li style={styles.suggestion} onClick={() => sendMessage("Is PROD-100 size M in stock?")}>Is PROD-100 size M in stock?</li>
            </ul>
          </div>
        )}
        
        {messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        
        {isLoading && <div style={styles.typing}>Bot is thinking...</div>}
        <div ref={messagesEndRef} />
      </div>

      <InputBar onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    height: '100vh',
    maxWidth: '800px',
    margin: '0 auto',
    backgroundColor: '#ffffff',
    boxShadow: '0 0 20px rgba(0,0,0,0.1)'
  },
  header: {
    padding: '20px',
    backgroundColor: '#0f172a',
    color: 'white',
    textAlign: 'center' as const
  },
  messageArea: {
    flex: 1,
    overflowY: 'auto' as const,
    padding: '20px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px',
    backgroundColor: '#f8fafc'
  },
  emptyState: {
    textAlign: 'center' as const,
    color: '#475569',
    marginTop: '40px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center' as const
  },
  suggestion: {
    backgroundColor: '#e2e8f0',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#1e293b',
    transition: 'background-color 0.2s',
  },
  typing: {
    padding: '12px 16px',
    backgroundColor: '#e2e8f0',
    borderRadius: '16px',
    fontSize: '14px',
    color: '#64748b',
    alignSelf: 'flex-start' as const,
    maxWidth: '80%'
  }
};
