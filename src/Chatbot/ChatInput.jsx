import { useState } from 'react';
import('https://unpkg.com/supersimpledev@8.0.1/chatbot.js');

export default function ChatInput({ chatMessage, setChatMessage }) {
  const [inputText, setInputText] = useState('');

  function saveInputText(e) {
    setInputText(e.target.value);
  }

  async function sendMessage() {
    if (!inputText.trim()) return;

    const newChatMessages = [
      ...chatMessage,
      {
        message: inputText,
        sender: 'User',
      },
    ];

    setChatMessage(newChatMessages);

    // 2. Add loading message
    const loadingMessage = {
      message: 'Loading...',
      sender: 'Robot',
    };

    setChatMessage([...newChatMessages, loadingMessage]);

    // 3. Wait for response (add 'await' here)
    const respond = await Chatbot.getResponseAsync(inputText);

    // 4. Replace loading with real response
    setChatMessage(prev => {
      // Remove the loading message and add real one
      const withoutLast = prev.slice(0, -1); // Remove last message (loading)
      return [
        ...withoutLast,
        {
          message: respond,
          sender: 'Robot',
        },
      ];
    });

    setInputText('');
  }

  const handleKeyPress = e => {
    if (e.key === 'Enter') {
      sendMessage();
    }
    if (e.key === 'Escape') {
      setInputText('');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '0',
        left: '0',
        right: '0',
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '12px',
        padding: '16px',
        backgroundColor: '#f5f5f7',
        borderTop: '1px solid #d2d2d7',
      }}
    >
      <input
        type="text"
        placeholder="Message Chatbot..."
        style={{
          color: '#1d1d1f',
          fontSize: '17px',
          padding: '12px 20px',
          width: '480px',
          backgroundColor: '#ffffff',
          border: '1px solid #d2d2d7',
          borderRadius: '12px',
          outline: 'none',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          boxShadow: '0 1px 6px rgba(0, 0, 0, 0.05)',
          transition: 'all 0.2s ease-in-out',
        }}
        onChange={saveInputText}
        value={inputText}
        onFocus={e => {
          e.target.style.border = '1px solid #198554';
          e.target.style.boxShadow = '0 0 0 3px rgba(0, 122, 255, 0.1)';
        }}
        onBlur={e => {
          e.target.style.border = '1px solid #d2d2d7';
          e.target.style.boxShadow = '0 1px 6px rgba(0, 0, 0, 0.05)';
        }}
        onKeyDown={handleKeyPress}
      />
      <button
        style={{
          color: '#ffffff',
          backgroundColor: '#198554',
          padding: '12px 28px',
          border: 'none',
          borderRadius: '12px',
          fontSize: '17px',
          fontWeight: '500',
          cursor: 'pointer',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          transition: 'all 0.2s ease-in-out',
          boxShadow: '0 1px 6px rgba(0, 122, 255, 0.2)',
        }}
        onMouseEnter={e => {
          e.target.style.backgroundColor = '#0e5b38ff';
          e.target.style.transform = 'scale(1.02)';
        }}
        onMouseLeave={e => {
          e.target.style.backgroundColor = '#198554';
          e.target.style.transform = 'scale(1)';
        }}
        onMouseDown={e => {
          e.target.style.transform = 'scale(0.98)';
        }}
        onMouseUp={e => {
          e.target.style.transform = 'scale(1.02)';
        }}
        onClick={sendMessage}
      >
        Send
      </button>
    </div>
  );
}
