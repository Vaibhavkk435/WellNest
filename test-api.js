// Simple test to verify Gemini API key
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function testGeminiAPI() {
  try {
    console.log('Testing Gemini API...');
    console.log('API Key present:', !!process.env.REACT_APP_GEMINI_API_KEY);
    console.log('API Key (first 10 chars):', process.env.REACT_APP_GEMINI_API_KEY?.substring(0, 10));

    if (!process.env.REACT_APP_GEMINI_API_KEY) {
      throw new Error('No API key found in environment variables');
    }

    const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    console.log('Sending test message...');
    const result = await model.generateContent("Hello, this is a test message. Please respond with a simple greeting.");
    const response = await result.response;
    const text = response.text();

    console.log('✅ API Test Successful!');
    console.log('Response:', text);
    
  } catch (error) {
    console.error('❌ API Test Failed:');
    console.error('Error:', error.message);
    
    if (error.message.includes('API key')) {
      console.error('🔑 This is likely an API key issue. Please check:');
      console.error('1. The API key is correct');
      console.error('2. The API key has the right permissions');
      console.error('3. Billing is set up for the Google Cloud project');
    }
  }
}

testGeminiAPI();