const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS so Angular (running on port 4200) can access this server
app.use(cors());
app.use(express.json());

// Serve employee data from employees.json
app.get('/api/employees', (req, res) => {
  const filePath = path.join(__dirname, 'employees.json');
  res.sendFile(filePath);
});

app.listen(PORT, () => {
  console.log(`Employee server running at http://localhost:${PORT}`);
  console.log(`Employee API endpoint: http://localhost:${PORT}/api/employees`);
});
