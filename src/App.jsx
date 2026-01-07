import ChatInput from './Chatbot/ChatInput';
import ChatMessage from './Chatbot/ChatMessage';
import WelcomeMessage from './Chatbot/WelcomeMessage';
import { useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';

function App() {
  const [chatMsg, setChatMsg] = useState([]);

  const chatMessagesRef = useRef(null);

  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [chatMsg]);

  return (
    <div
      style={{
        height: 'calc(100vh - 120px)',
        overflowY: 'auto',
        paddingBottom: '100px',
      }}
      ref={chatMessagesRef}
    >
      {chatMsg.length === 0 ? (
        <WelcomeMessage />
      ) : (
        chatMsg.map((msg, index) => (
          <ChatMessage key={index} message={msg.message} sender={msg.sender} />
        ))
      )}
      <ChatInput chatMessage={chatMsg} setChatMessage={setChatMsg} />
    </div>
  );
}

export default App;
