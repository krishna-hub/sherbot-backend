// services/openaiService.js
// services/openaiService.js
import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config(); // 👈 Add this lin

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

console.log('🔑 OPENROUTER_API_KEY:', OPENROUTER_API_KEY);


export async function askSherlock(message) {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'http://localhost:3000',
      'X-Title': 'Sherbot'
    },
    body: JSON.stringify({
      model: 'openai/gpt-3.5-turbo',  // ✅ fixed model name
      messages: [
        { role: 'system', content: 'You are Sherlock Holmes. Respond like the legendary detective: observant, sharp, and witty.' },
        { role: 'user', content: message }
      ]
    })
  });

  if (!response.ok) {
    const error = await response.text();
    console.error('OpenRouter Error:', error);
    throw new Error('Failed to fetch response from OpenRouter');
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
