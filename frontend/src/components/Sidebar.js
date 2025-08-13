import React, { useState } from 'react';

// SVG Icons for a cleaner look
const SearchIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" color="#54656f" style={{margin: '0 12px'}}><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path></svg>
);

const NewChatIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19.005 3.175H4.674C3.642 3.175 3 3.789 3 4.821V21.02l3.544-3.514h12.461c1.033 0 2.064-1.032 2.064-2.064V4.821c-.001-1.032-1.032-1.646-2.064-1.646zm-4.989 9.069h-2.24v2.24a.93.93 0 1 1-1.86 0v-2.24h-2.24a.93.93 0 0 1 0-1.86h2.24V8.145a.93.93 0 1 1 1.86 0v2.24h2.24a.93.93 0 1 1 0 1.86z"></path></svg>
);

const MoreIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"></path></svg>
);


const Sidebar = ({ conversations, selectedConversation, onSelectConversation }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredConversations = conversations.filter(convo =>
        convo.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Chats</h3>
        <div className="sidebar-header-buttons">
            <button><NewChatIcon /></button>
            <button><MoreIcon /></button>
        </div>
      </div>
      <div className="sidebar-search">
        <div className="search-container">
            <SearchIcon />
            <input
                type="text"
                placeholder="Search or start a new chat"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>
      <div className="chat-list">
        {filteredConversations.map(convo => (
          <div
            key={convo._id}
            className={`chat-item ${selectedConversation?._id === convo._id ? 'active' : ''}`}
            onClick={() => onSelectConversation(convo)}
          >
            <div className="chat-info">
              <h4>{convo.name}</h4>
              <p>{convo.messages[convo.messages.length - 1]?.text?.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
