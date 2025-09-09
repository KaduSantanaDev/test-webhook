const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// POST endpoint to receive webhook calls
app.post('/webhook', (req, res) => {
  const payload = req.body;
  
  
  console.log('Received webhook payload:', payload);

  // Respond to the webhook sender
  res.status(200).json(payload);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

