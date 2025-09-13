//server
const express = require('express');
const app = express();
const port = 3000;

//middleware
app.use(express.json());

//routes
app.get('/', (req, res) => {
  res.send('welcome to the home page');
});
app.get('/Services', (req, res) => {
  res.send('welcome to services page');
});
app.get('/contact', (req, res) => {
  res.send('welcome to the contact page');
});

app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`);
});
// const hostname = "127.0.0.1";
//const port = process.env.PORT;