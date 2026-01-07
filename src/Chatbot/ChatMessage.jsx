import userImage from './Images/imageUser.png';
import chatbotImage from './Images/imageChatbot.png';

function ChatMessage({ message, sender }) {
  const isUser = sender === 'User';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        margin: '10px 0',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          width: '100%',
          maxWidth: '800px',
        }}
      >
        {!isUser && (
          <img
            src={chatbotImage}
            alt="Chatbot"
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          />
        )}

        <div
          style={{
            backgroundColor: isUser ? '#198554' : '#F2F2F7',
            color: isUser ? 'white' : 'black',
            padding: '12px 16px',
            borderRadius: '18px',
            maxWidth: '70%',
            marginLeft: isUser ? 'auto' : '0',
            marginRight: isUser ? '0' : 'auto',
            borderBottomRightRadius: isUser ? '4px' : '18px',
            borderBottomLeftRadius: isUser ? '18px' : '4px',
            fontSize: '16px',
          }}
        >
          {message}
        </div>

        {isUser && (
          <img
            src={userImage}
            alt="User"
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          />
        )}
      </div>
    </div>
  );
}

export default ChatMessage;
