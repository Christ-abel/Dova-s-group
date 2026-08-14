import React, { useState, useEffect } from 'react';
import { ChatProvider } from './context/ChatContext';
import ChatWindow from './components/ChatWindow';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [view, setView] = useState<'chat' | 'admin'>('chat');

  useEffect(() => {
    if (window.location.pathname === '/admin') {
      setView('admin');
    } else {
      setView('chat');
    }
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#f5f5f5' }}>
      <div style={{ flex: 1, overflow: 'auto' }}>
        {view === 'chat' ? (
          <ChatProvider>
            <ChatWindow />
          </ChatProvider>
        ) : (
          <AdminDashboard />
        )}
      </div>
    </div>
  );
}

export default App;
