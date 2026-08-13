import React from 'react';
import { Message } from '../context/ChatContext';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div style={{
      ...styles.wrapper,
      justifyContent: isUser ? 'flex-end' : 'flex-start'
    }}>
      <div style={{
        ...styles.bubble,
        backgroundColor: isUser ? '#2563eb' : '#ffffff',
        color: isUser ? '#ffffff' : '#1e293b',
        border: isUser ? 'none' : '1px solid #e2e8f0',
        borderBottomRightRadius: isUser ? '4px' : '16px',
        borderBottomLeftRadius: !isUser ? '4px' : '16px',
      }}>
        <div style={styles.content}>{message.content}</div>
        
        {message.data?.trackingLink && (
          <a 
            href={message.data.trackingLink} 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.link}
          >
            Track your package ↗
          </a>
        )}
        
        <div style={{
          ...styles.timestamp,
          color: isUser ? 'rgba(255,255,255,0.7)' : '#94a3b8'
        }}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    width: '100%',
    marginBottom: '8px'
  },
  bubble: {
    maxWidth: '75%',
    padding: '12px 16px',
    borderRadius: '16px',
    position: 'relative' as const,
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
  },
  content: {
    fontSize: '15px',
    lineHeight: '1.5',
    whiteSpace: 'pre-wrap' as const
  },
  link: {
    display: 'inline-block',
    marginTop: '12px',
    padding: '8px 16px',
    backgroundColor: '#f1f5f9',
    color: '#2563eb',
    textDecoration: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '500' as const
  },
  timestamp: {
    fontSize: '11px',
    marginTop: '8px',
    textAlign: 'right' as const
  }
};
