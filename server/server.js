import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  // Here you can add logic to handle the contact form data
  // For example, sending emails or storing in a database
  res.json({ success: true, message: 'Message received successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});