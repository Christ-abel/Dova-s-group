import React, { useState } from 'react';

interface InputBarProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export default function InputBar({ onSend, disabled }: InputBarProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder="Type your message... (Press Enter to send)"
        style={styles.input}
        rows={1}
      />
      <button 
        type="submit" 
        disabled={!input.trim() || disabled}
        style={{
          ...styles.button,
          opacity: (!input.trim() || disabled) ? 0.5 : 1
        }}
      >
        Send
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: 'flex',
    padding: '16px',
    backgroundColor: 'white',
    borderTop: '1px solid #e2e8f0',
    gap: '12px',
    alignItems: 'center' as const
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '24px',
    border: '1px solid #cbd5e1',
    resize: 'none' as const,
    outline: 'none',
    fontFamily: 'inherit',
    fontSize: '15px'
  },
  button: {
    padding: '10px 24px',
    backgroundColor: '#0f172a',
    color: 'white',
    border: 'none',
    borderRadius: '24px',
    cursor: 'pointer',
    fontWeight: '600' as const,
    fontSize: '15px',
    transition: 'opacity 0.2s'
  }
};
