import React, { useState } from 'react';

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  const dummyConversation = [
    { type: 'bot', message: 'Hello! Welcome to Oranium Tech! How can I help you today?' },
    { type: 'user', message: 'What courses do you offer?' },
    { type: 'bot', message: 'We offer comprehensive IT courses including AWS, DevOps, Full Stack Development, Data Science, and Cloud Computing. All courses come with 100% placement support!' },
    { type: 'user', message: 'How long are the courses?' },
    { type: 'bot', message: 'Our courses range from 3-6 months depending on the program. Each course includes hands-on projects and real-world experience.' },
    { type: 'user', message: 'Do you provide placement assistance?' },
    { type: 'bot', message: 'Yes! We provide 100% placement support with our hiring partners including TCS, Wipro, Infosys, Cognizant, and Amazon.' }
  ];

  return (
    <>
      <div style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: 9999
      }} className="chatbot-container">
        <style>
          {`
            @keyframes ballBounce {
              0%, 100% { 
                transform: translateY(0px) scale(1);
                box-shadow: 0 5px 15px rgba(255, 107, 53, 0.4), inset 0 -8px 16px rgba(0, 0, 0, 0.3), inset 0 8px 16px rgba(255, 255, 255, 0.4);
              }
              50% { 
                transform: translateY(-20px) scale(1.05);
                box-shadow: 0 25px 40px rgba(255, 107, 53, 0.6), inset 0 -12px 24px rgba(0, 0, 0, 0.4), inset 0 12px 24px rgba(255, 255, 255, 0.5);
              }
            }
            @media (max-width: 768px) {
              .chatbot-main-btn {
                width: 50px !important;
                height: 50px !important;
              }
              .chatbot-container {
                bottom: 10px !important;
                right: 10px !important;
              }
              .chatbot-modal {
                width: 90vw !important;
                max-width: 350px !important;
                right: 10px !important;
                bottom: 70px !important;
              }
              .chatbot-main-btn svg {
                width: 24px !important;
                height: 24px !important;
              }
            }
          `}
        </style>
        
        <button
          className="chatbot-main-btn"
          onClick={() => setIsOpen(true)}
          style={{
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, #ffa726 0%, #ff8c42 30%, #ff6b35 60%, #e64a19 100%)',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'ballBounce 2s ease-in-out infinite',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="chatbot-modal" style={{
          position: 'fixed',
          bottom: '120px',
          right: '30px',
          width: '400px',
          height: '500px',
          backgroundColor: 'white',
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          zIndex: 10000
        }}>
            <div style={{
              background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 50%, #ffa726 100%)',
              color: 'white',
              padding: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.9 1 3 1.9 3 3V21C3 22.1 3.9 23 5 23H19C20.1 23 21 22.1 21 21V9M19 21H5V3H13V9H19Z"/>
                  </svg>
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Oranium Assistant</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.9 }}>Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  padding: '5px'
                }}
              >
                ×
              </button>
            </div>

            <div style={{
              flex: 1,
              padding: '1rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              {dummyConversation.map((msg, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start'
                }}>
                  <div style={{
                    maxWidth: '80%',
                    padding: '0.8rem 1rem',
                    borderRadius: msg.type === 'user' ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
                    backgroundColor: msg.type === 'user' ? '#3b82f6' : '#f1f5f9',
                    color: msg.type === 'user' ? 'white' : '#334155',
                    fontSize: '0.9rem',
                    lineHeight: '1.4'
                  }}>
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              padding: '1rem',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              gap: '10px'
            }}>
              <input
                type="text"
                placeholder="Type your message..."
                style={{
                  flex: 1,
                  padding: '0.8rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '25px',
                  outline: 'none',
                  fontSize: '0.9rem'
                }}
              />
              <button style={{
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M2,21L23,12L2,3V10L17,12L2,14V21Z"/>
                </svg>
              </button>
            </div>
        </div>
      )}
    </>
  );
};

export default FloatingChatbot;