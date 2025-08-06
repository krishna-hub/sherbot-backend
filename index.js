import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { askSherlock } from './services/openaiService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/ask', async (req, res) => {
    try {
      const { message } = req.body;
      console.log('✅ Received message:', message);
  
      const reply = await askSherlock(message);
  
      console.log('🧠 OpenAI reply:', reply);
      res.json({ reply });
    } catch (err) {
      console.error('❌ Error while calling askSherlock:', err); // 🔥 Log full error
      res.status(500).json({ error: 'Something went wrong' });
    }
  });
  

app.listen(PORT, () => {
  console.log(`Sherbot backend is running on port ${PORT}`);
});
