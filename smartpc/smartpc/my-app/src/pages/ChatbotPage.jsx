import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Hello! I'm TechWise AI Assistant. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    'Compare laptops',
    'Best gaming PC',
    'Budget recommendations',
    'Specs explanation'
  ];

  const botResponses = {
    'compare laptops': "I can help you compare laptops! What's your budget and primary use? (Gaming, Work, Student, Creative)",
    'best gaming pc': "For gaming PCs, focus on: GPU (RTX 4070+), CPU (i7/Ryzen 7+), 16GB+ RAM, SSD. What's your budget?",
    'budget recommendations': "What's your budget? Options: Budget ($300-$600), Mid-range ($600-$1200), Premium ($1200+)",
    'specs explanation': "I can explain any tech specs! Ask me about: CPU, GPU, RAM, Storage, Display, Battery.",
    'default': "That's a great question! Could you provide more details about your needs?"
  };

  const handleSendMessage = (messageText = inputMessage) => {
    if (!messageText.trim()) return;

    const newMessage = {
      type: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const botMessage = {
        type: 'bot',
        text: botResponses[messageText.toLowerCase()] || botResponses['default'],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">

        {/* Header */}
        <div className="card mb-3 shadow-sm">
          <div className="card-body d-flex align-items-center">
            <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px' }}>
              <Bot size={24} className="text-white" />
            </div>
            <div>
              <h5 className="mb-1">TechWise AI Assistant</h5>
              <small className="text-success d-flex align-items-center">
                <span className="rounded-circle bg-success me-2" style={{ width: '8px', height: '8px', display: 'inline-block' }}></span>
                Online
              </small>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="card mb-3 shadow-sm" style={{ height: '500px', overflowY: 'auto' }}>
          <div className="card-body d-flex flex-column gap-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`d-flex ${msg.type === 'user' ? 'justify-content-end' : 'justify-content-start'}`}>
                <div className={`d-flex align-items-start ${msg.type === 'user' ? 'flex-row-reverse' : ''} gap-2`}>
                  <div className={`rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 ${msg.type === 'bot' ? 'bg-primary bg-opacity-10' : 'bg-secondary bg-opacity-10'}`} style={{ width: '32px', height: '32px' }}>
                    {msg.type === 'bot' ? <Bot size={18} className="text-primary" /> : <User size={18} className="text-secondary" />}
                  </div>
                  <div>
                    <div className={`rounded-3 px-3 py-2 ${msg.type === 'bot' ? 'bg-light text-dark' : 'bg-primary text-white'}`}>
                      {msg.text}
                    </div>
                    <small className="text-muted">{msg.time}</small>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="d-flex justify-content-start">
                <div className="d-flex align-items-start gap-2">
                  <div className="rounded-circle d-flex align-items-center justify-content-center bg-primary bg-opacity-10" style={{ width: '32px', height: '32px' }}>
                    <Bot size={18} className="text-primary" />
                  </div>
                  <div className="rounded-3 px-3 py-2 bg-light">
                    <Loader size={20} className="text-muted animate-spin" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef}></div>
          </div>
        </div>

        {/* Quick Replies */}
        <div className="card mb-3 shadow-sm">
          <div className="card-body d-flex flex-wrap gap-2">
            {quickReplies.map((reply, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(reply)}
                className="btn btn-outline-primary btn-sm"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="card mb-3 shadow-sm">
          <div className="card-body d-flex gap-2">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows={1}
              className="form-control resize-none"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim()}
              className="btn btn-primary d-flex align-items-center justify-content-center"
            >
              <Send size={20} />
            </button>
          </div>
          <div className="text-center mt-1">
            <small className="text-muted">Press Enter to send • Shift + Enter for new line</small>
          </div>
        </div>

        {/* Info Banner */}
        <div className="alert alert-primary text-center">
          💡 <strong>Tip:</strong> Be specific about your needs for better recommendations!
        </div>

      </div>
    </div>
  );
};

export default ChatbotPage;
