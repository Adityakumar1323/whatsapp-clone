// frontend/src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import './App.css';

const API_URL = 'http://localhost:5000'; // Change to your deployed backend URL

function App() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/api/conversations`)
      .then(response => {
        setConversations(response.data);
        if (response.data.length > 0) {
            setSelectedConversation(response.data[0]);
        }
      })
      .catch(error => console.error('Error fetching conversations:', error));
  }, []);

  const handleSendMessage = (message) => {
      if (message.trim() === '') return;

      const newMessage = {
          wa_id: selectedConversation.wa_id,
          name: selectedConversation.name,
          from: '918329446654', // Your business number
          text: message,
          timestamp: Math.floor(Date.now() / 1000)
      };

      axios.post(`${API_URL}/api/messages`, newMessage)
          .then(response => {
              const updatedConversations = conversations.map(convo =>
                  convo.wa_id === response.data.wa_id ? response.data : convo
              );
              setConversations(updatedConversations);
              setSelectedConversation(response.data);
          })
          .catch(error => console.error('Error sending message:', error));
  };


  return (
    <div className="whatsapp-clone">
      <Sidebar
        conversations={conversations}
        selectedConversation={selectedConversation}
        onSelectConversation={setSelectedConversation}
      />
      <ChatWindow
        conversation={selectedConversation}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

export default App;
