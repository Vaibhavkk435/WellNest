import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

function SimpleChatPage({ onBackToHome }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your mental health assistant powered by Gemini AI. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize Gemini AI
  let genAI, model;
  try {
    if (process.env.REACT_APP_GEMINI_API_KEY) {
      genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
      model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      console.log('✅ Gemini AI initialized successfully');
    } else {
      console.log('❌ No API key found');
    }
  } catch (error) {
    console.error('Error initializing Gemini AI:', error);
  }

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    const userInput = input;
    setInput('');

    try {
      if (model && process.env.REACT_APP_GEMINI_API_KEY) {
        // Use Gemini AI
        const prompt = `You are a compassionate mental health assistant. Please respond to this message with empathy, understanding, and helpful guidance. Keep responses supportive and professional. If the user mentions crisis or emergency situations, remind them to contact emergency services. User message: "${userInput}"`;
        
        console.log('🤖 Sending to Gemini AI...');
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const botText = response.text();
        
        const botMessage = { 
          id: Date.now() + 1, 
          text: botText, 
          sender: 'bot' 
        };
        setMessages(prev => [...prev, botMessage]);
        console.log('✅ Received AI response');
      } else {
        // Fallback response
        const fallbackResponses = [
          "Thank you for sharing. I'm here to support you. How are you feeling today?",
          "I understand this might be difficult to talk about. Your feelings are valid and important.",
          "It takes courage to reach out for help. What kind of support would be most helpful right now?",
          "I'm here to listen without judgment. Can you tell me more about what's on your mind?"
        ];
        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        
        const botMessage = { 
          id: Date.now() + 1, 
          text: randomResponse, 
          sender: 'bot' 
        };
        setMessages(prev => [...prev, botMessage]);
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage = { 
        id: Date.now() + 1, 
        text: "I'm having some technical difficulties right now, but I'm still here for you. Please know that your mental health matters, and if you need immediate support, please contact a mental health professional.", 
        sender: 'bot' 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', background: '#FFF8E7', minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#374151' }}>Mental Health Chat</h1>
          <button 
            onClick={onBackToHome}
            style={{
              background: '#6B7280',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '25px',
              cursor: 'pointer'
            }}
          >
            ← Back to Home
          </button>
        </div>
        
        <div style={{ 
          background: 'white', 
          border: '1px solid #E5E7EB', 
          borderRadius: '10px', 
          height: '400px', 
          padding: '20px',
          marginBottom: '20px',
          overflowY: 'auto'
        }}>
          {messages.map(message => (
            <div key={message.id} style={{ 
              marginBottom: '15px',
              textAlign: message.sender === 'user' ? 'right' : 'left'
            }}>
              <div style={{
                display: 'inline-block',
                padding: '10px 15px',
                borderRadius: '20px',
                background: message.sender === 'user' ? '#FFD84D' : '#F3F4F6',
                color: message.sender === 'user' ? '#374151' : '#374151',
                maxWidth: '70%'
              }}>
                {message.text}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div style={{ textAlign: 'left', marginBottom: '15px' }}>
              <div style={{
                display: 'inline-block',
                padding: '10px 15px',
                borderRadius: '20px',
                background: '#F3F4F6',
                color: '#374151'
              }}>
                <span style={{ opacity: 0.7 }}>🤖 Thinking...</span>
              </div>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: '12px',
              border: '1px solid #D1D5DB',
              borderRadius: '25px',
              outline: 'none'
            }}
          />
          <button
            onClick={sendMessage}
            style={{
              background: '#FFD84D',
              color: '#374151',
              border: 'none',
              padding: '12px 20px',
              borderRadius: '25px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default SimpleChatPage;