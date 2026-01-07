import chatbotImage from './Images/imageChatbot.png';

function WelcomeMessage() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: 'calc(100vh - 200px)',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <img
        src={chatbotImage}
        alt="Chatbot"
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          marginBottom: '20px',
        }}
      />
      <h2
        style={{
          fontSize: '28px',
          color: '#1d1d1f',
          marginBottom: '12px',
          fontWeight: '600',
        }}
      >
        Chatbot
      </h2>
      <p
        style={{
          fontSize: '15px',
          color: '#86868b',
          maxWidth: '400px',
          lineHeight: '1.5',
        }}
      >
        Start a conversation by typing a message below
      </p>
    </div>
  );
}

export default WelcomeMessage;
