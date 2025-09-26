import React, { useState, useEffect, useRef } from 'react';
import './ChatBot.css';

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI Health Assistant powered by Gemini AI. I can help you with medical questions, symptom discussions, and general health information. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const quickQuestions = [
    "What are the symptoms of flu?",
    "How to maintain good mental health?",
    "Best practices for heart health",
    "When should I see a doctor?",
    "How to boost immune system?",
    "What is a healthy diet?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // NEW FUNCTION: Format bot messages to handle **bold** text and better structure
  const formatBotMessage = (text) => {
    if (!text) return '';

    // Convert **text** to HTML bold tags
    let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Convert bullet points properly
    formatted = formatted.replace(/^\* (.*$)/gm, '• $1');
    
    // Convert numbered lists
    formatted = formatted.replace(/^\d+\.\s+(.*$)/gm, '$1');
    
    // Split into paragraphs for better readability
    const paragraphs = formatted.split('\n\n').filter(p => p.trim());
    
    if (paragraphs.length <= 1) {
      // Single paragraph - just format it
      return <div dangerouslySetInnerHTML={{ __html: formatted }} />;
    } else {
      // Multiple paragraphs - render each separately
      return paragraphs.map((paragraph, index) => (
        <p key={index} dangerouslySetInnerHTML={{ __html: paragraph.trim() }} />
      ));
    }
  };

  const handleSendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // YOUR EXISTING API CALL
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText,
          history: messages.slice(-5) // Send last 5 messages for context
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage = {
          id: Date.now() + 1,
          text: data.response, // The API response will now be properly formatted
          sender: 'bot',
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        throw new Error('Failed to get response');
      }
    } catch (error) {
      // Enhanced fallback with better formatting examples
      const fallbackResponses = [
        `I understand you're asking about health-related topics. While I can provide general information, please remember that I'm an AI assistant and my responses shouldn't replace professional medical advice.

**Important Guidelines:**
• Always consult healthcare professionals for personalized advice
• Use this information as general guidance only
• For urgent concerns, seek immediate medical attention`,

        `That's an interesting health question. For specific medical concerns, I'd recommend consulting with a healthcare professional who can provide personalized advice based on your individual situation.

**Remember:**
• Every person's health needs are unique
• Professional medical evaluation is irreplaceable
• This AI provides general information only`,

        `I can help provide general health information. However, for accurate diagnosis and treatment recommendations, it's always best to consult with qualified medical professionals.

**Key Points:**
• General health information can be helpful for understanding
• **Professional diagnosis** requires proper medical examination
• Always verify important health decisions with healthcare providers`,

        `Thank you for your question about health. While I can offer general guidance, please consult healthcare providers for medical advice tailored to your specific needs.

**Best Practices:**
• Keep a health journal for doctor visits
• Ask questions during medical appointments
• **Follow professional medical advice** over AI suggestions`
      ];

      const botMessage = {
        id: Date.now() + 1,
        text: fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)],
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question) => {
    handleSendMessage(question);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Chat cleared! I'm here to help with any health-related questions you might have.",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot">
        {/* Enhanced Header */}
        <div className="chatbot-header">
          <div className="header-content">
            <div className="header-info">
              <div className="bot-avatar">
                <span className="avatar-icon">🤖</span>
                <div className="status-indicator active"></div>
              </div>
              <div className="bot-details">
                <h2>Medical AI Assistant</h2>
                <p>Powered by Gemini AI • Always Online</p>
              </div>
            </div>
            <button 
              className="clear-chat-button"
              onClick={clearChat}
              title="Clear conversation"
            >
              <span>🗑️</span>
              Clear Chat
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div className="chatbot-content">
          <div className="messages-container">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`message ${message.sender} ${message.sender === 'bot' ? 'slide-in-left' : 'slide-in-right'}`}
              >
                <div className="message-wrapper">
                  {message.sender === 'bot' && (
                    <div className="message-avatar">
                      <span>🤖</span>
                    </div>
                  )}
                  
                  <div className="message-content">
                    <div className="message-bubble">
                      {/* IMPROVED MESSAGE RENDERING */}
                      <div className="message-text-content">
                        {message.sender === 'bot' ? (
                          // Format bot messages with proper HTML rendering
                          formatBotMessage(message.text)
                        ) : (
                          // Keep user messages as plain text
                          <p>{message.text}</p>
                        )}
                      </div>
                      <span className="timestamp">{message.timestamp}</span>
                    </div>
                  </div>
                  
                  {message.sender === 'user' && (
                    <div className="message-avatar user-avatar">
                      <span>👤</span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="message bot slide-in-left">
                <div className="message-wrapper">
                  <div className="message-avatar">
                    <span>🤖</span>
                  </div>
                  <div className="message-content">
                    <div className="message-bubble">
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions - Only show when conversation is new */}
          {messages.length <= 2 && (
            <div className="quick-questions">
              <h4>Try asking about:</h4>
              <div className="quick-questions-grid">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="quick-question-button"
                    onClick={() => handleQuickQuestion(question)}
                    disabled={isLoading}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Form */}
          <div className="chat-input-form">
            <div className="input-container">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your health question here..."
                className="chat-input"
                disabled={isLoading}
                rows="1"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="send-button"
                title="Send message"
              >
                {isLoading ? (
                  <span className="loading-spinner">⏳</span>
                ) : (
                  <span>📤</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Disclaimer */}
        <div className="chatbot-disclaimer">
          <div className="disclaimer-icon">⚠️</div>
          <div className="disclaimer-content">
            <strong>Important:</strong> This AI provides general health information only. 
            Always consult qualified healthcare professionals for medical advice, diagnosis, or treatment.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;