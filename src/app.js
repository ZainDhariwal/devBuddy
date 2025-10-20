const express = require('express');
const path = require('path');
const {MongoClient} = require('mongodb');

const mongoUrl = 'mongodb+srv://dummy_user:user4574@cluster0.ixfnc.mongodb.net/';
const dbName = 'newDatabase';

const mongodbClient = new MongoClient(mongoUrl);



const app = express();


app.get('/user', async (req, res) => {
  try {
    await mongodbClient.connect();
    const db = mongodbClient.db(dbName);
    const user = await db.collection('users').findOne({});
    res.send(`User page. User data: ${JSON.stringify(user)}`);
  } catch (err) {
    res.status(500).send('Database error');
  }
});

app.post('/user', async (req, res) => {
  res.send('User POST endpoint - to be implemented');
});
app.get('/testingDynamic/:userID', async (req, res) => {
  console.log(req.params);
  res.send(req.params);
});


app.listen(7777, () => {
  console.log('Server is running on port 7777');
  console.log('Visit http://localhost:7777 to see the login page');
});