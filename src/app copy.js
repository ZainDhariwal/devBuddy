const express = require('express');
const path = require('path');
const connectDB = require('./config/database');
const {adminAuth , userAuth} = require('./Middlewares/auth');




const app = express();


app.use('/admin' , adminAuth);


app.use('/admin/getAllUsers' , (req, res , next) => {
  // res.send('This is nothing route');
  console.log('First handler for nothing route');
  next();
  // res.send('This is the first handler for nothing route');
} , (req, res) => {
  res.send('This is the second handler for nothing route');
});



app.post('/user', async (req, res) => {
  res.send('User POST endpoint - to be implemented');
});
app.get('/testingDynamic/:userID', async (req, res) => {
  console.log(req.params);
  res.send(req.params);
});


app.get('/playingWithError' , (req , res) => {
  try{
    throw new Error('Wrong Error occurred!');

  }catch(err){
    res.status(500).send('An error occurred: ' + err.message);
  }
});

app.use('/' , (err , req , res , next) => {
  if(err){
    console.error('Error handler caught an error:', err.message);
    res.status(500).send('Something broke! ' + err.message);
  }
});

connectDB().then(()=>{
  console.log("Database is connected successfully!!!!!!");
  app.listen(7777, () => {
    console.log('Server is running on port 7777');
    console.log('Visit http://localhost:7777 to access APIs');
  });
}).catch((err)=>{
  console.log("database cannot be connected : " + err.message);
})
