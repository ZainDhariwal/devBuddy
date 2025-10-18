const express = require('express');

const app = express();

app.use('/buddy', function(req, res, next) {
  res.send('Hello from / and what you want from here???');
});

app.use('/hello', function(req, res, next) {
  res.send('Hello hello helloo heloooo');
});

app.use('/test' ,function(req, res, next) {
  res.send('Hello from the server:');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});