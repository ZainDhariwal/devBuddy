const express = require('express');
const connectDB = require('./config/database');
const cookieParser = require('cookie-parser');
const {authRouter} = require('./routes/auth');
const {profileRouter} = require('./routes/profile');
const {requestRouter} = require('./routes/request');
const {userRouter} = require('./routes/user');

const app = express();

app.use(express.json()); 
app.use(cookieParser());

app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', requestRouter);
app.use('/', userRouter);



connectDB().then(()=>{
  console.log("Database is connected successfully!!!!!!");
  app.listen(7777, () => {
    console.log('Server is running on port 7777');
    console.log('Visit http://localhost:7777 to access APIs');
  });
}).catch((err)=>{
  console.log("database cannot be connected : " + err.message);
})
