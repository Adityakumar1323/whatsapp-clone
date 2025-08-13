import React, { useState, useEffect, useRef } from 'react';

// SVG Icons
const SearchIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path></svg>
);

const MoreIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"></path></svg>
);

const EmojiIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11.999 2C6.477 2 2 6.477 2 12s4.477 10 9.999 10C17.522 22 22 17.522 22 12S17.522 2 11.999 2zM12 20c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2.5-8c.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5-1.5-.672-1.5-1.5.672-1.5 1.5-1.5zm5 0c.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5-1.5-.672-1.5-1.5.672-1.5 1.5-1.5zm-2.5 4c-1.757 0-3.261-1.042-3.938-2.5h7.876c-.677 1.458-2.181 2.5-3.938 2.5z"></path></svg>
);

const AttachIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c-1.93 0-3.5 1.57-3.5 3.5v11.5c0 2.76 2.24 5 5 5s5-2.24 5-5V6h-1.5z"></path></svg>
);

const MicIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z"></path></svg>
);


const ChatWindow = ({ conversation, onSendMessage }) => {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  const handleSend = () => {
    onSendMessage(message);
    setMessage('');
  };

  if (!conversation) {
    return (
      <div className='chat-window'>
        <div className='no-chat-selected'>
          <h2>Select a chat to start messaging</h2>
        </div>
      </div>
    );
  }

  const myPhoneNumber = '918329446654'; 

  return (
    <div className='chat-window'>
      <div className='chat-header'>
        <div className="chat-header-info">
            <h4>{conversation.name}</h4>
            <p>{conversation.wa_id}</p>
        </div>
        <div className="chat-header-buttons">
            <button><SearchIcon /></button>
            <button><MoreIcon /></button>
        </div>
      </div>
      <div className='message-area'>
        {conversation.messages.map(msg => (
          <div key={msg.id} className={`message-bubble ${msg.from !== myPhoneNumber ? 'received' : 'sent'}`}>
            <p>{msg.text.body}</p>
            <div className='message-meta'>
              <span>{new Date(parseInt(msg.timestamp) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              {msg.from === myPhoneNumber && (
                  <span className='status'>{msg.status}</span>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className='message-input'>
        <button><EmojiIcon /></button>
        <button><AttachIcon /></button>
        <input
          type='text'
          placeholder='Type a message...'
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleSend()}
        />
        <button><MicIcon /></button>
      </div>
    </div>
  );
};

export default ChatWindow;
