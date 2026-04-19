import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import z from 'zod';

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello world!');
});
const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'Prompt is required')
    .max(1000, 'Prompt must be less than 1000 characters'),
});
app.post('/api/chat', async (req: Request, res: Response) => {
  const validation = chatSchema.safeParse(req.body);
  if (!validation.success) {
    return res.status(400).json({ error: validation.error.format() });
  }
  try {
    const { prompt } = req.body;
    let chatHistory = [];
    chatHistory.push({ role: 'user', content: prompt });

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3',
        prompt: prompt,
        stream: false,
        messages: chatHistory,
      }),
    });

    res.json({ message: await response.json() });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/data', (req: Request, res: Response) => {
  res.json({ message: 'This is some data from the server.' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
