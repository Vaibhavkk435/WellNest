import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import './ChatPage.css';

function ChatPage({ onBackToHome }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your mental health assistant powered by Gemini AI. How can I help you today?",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize Gemini AI with error handling
  console.log('API Key available:', !!process.env.REACT_APP_GEMINI_API_KEY);
  console.log('API Key (first 10 chars):', process.env.REACT_APP_GEMINI_API_KEY?.substring(0, 10));
  
  let genAI, model;
  try {
    if (process.env.REACT_APP_GEMINI_API_KEY) {
      genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
      model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      console.log('Gemini AI initialized successfully');
    } else {
      console.error('No API key found in environment variables');
    }
  } catch (error) {
    console.error('Error initializing Gemini AI:', error);
  }

  const sendMessage = async () => {
    if (inputMessage.trim() === '') return;

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, newMessage]);
    const userInput = inputMessage;
    setInputMessage('');
    setIsLoading(true);

    try {
      console.log('Attempting to send message to Gemini API...');
      
      if (!model) {
        throw new Error('Gemini AI model not initialized');
      }

      // Create a mental health-focused prompt
      const prompt = `You are a compassionate mental health assistant. Please respond to this message with empathy, understanding, and helpful guidance. Keep responses supportive and professional. If the user mentions crisis or emergency situations, remind them to contact emergency services. User message: "${userInput}"`;
      
      console.log('Sending prompt to Gemini...');
      const result = await model.generateContent(prompt);
      console.log('Received response from Gemini:', result);
      
      const response = await result.response;
      console.log('Processed response:', response);
      
      const botResponse = {
        id: messages.length + 2,
        text: response.text(),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      console.error('Error details:', error.message);
      
      // Provide helpful fallback responses
      const fallbackResponses = [
        "I understand you're reaching out for support. While I'm having technical difficulties right now, please know that your feelings are valid and important.",
        "Thank you for sharing with me. I'm experiencing some connection issues, but I want you to know that seeking help is a brave step.",
        "I'm here to listen, though I'm having some technical challenges at the moment. Your mental health matters, and there are always people ready to help.",
        "I appreciate you opening up. While I'm having trouble responding properly right now, please remember that you're not alone in this journey."
      ];
      
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      
      const errorResponse = {
        id: messages.length + 2,
        text: randomResponse + " If you need immediate support, please contact a mental health professional or crisis hotline.",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <nav className="chat-navbar">
        <button className="back-btn" onClick={onBackToHome}>
          ← Back to Home
        </button>
        <div className="chat-logo">MEGHNA Chat</div>
        <div className="chat-status">
          <span className="status-indicator"></span>
          Online
        </div>
      </nav>

      <div className="chat-main">
        <div className="chat-header">
          <h2>Mental Health Support Chat</h2>
          <p>Talk to our AI assistant for immediate support and guidance</p>
        </div>

        <div className="chat-messages">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.sender}`}>
              <div className="message-bubble">
                <p>{message.text}</p>
                <span className="timestamp">{message.timestamp}</span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message bot">
              <div className="message-bubble">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="timestamp">Typing...</span>
              </div>
            </div>
          )}
        </div>

        <div className="chat-input-section">
          <div className="chat-input-container">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="chat-input"
            />
            <button onClick={sendMessage} className="send-btn" disabled={isLoading || inputMessage.trim() === ''}>
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </div>
          <p className="chat-disclaimer">
            This is an AI assistant. For emergency situations, please contact your local emergency services.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;