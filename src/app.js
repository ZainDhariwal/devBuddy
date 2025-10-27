const express = require('express');
const connectDB = require('./config/database');
const app = express();
const User = require('./models/user');


app.use(express.json());

app.
('/signup', async (req, res) => {
  console.log("Signup API called" , req.body);

  const user = new User(req.body);
  try{
    await user.save();
    res.send('User created successfully');
  }catch(err){
    res.status(500).send('Error creating user: ' + err.message);  
  }

});

app.get('/user' , async (req, res) => {
  try{
    const email = req.body.email;
    const users = await User.find({emailId: email});
    res.json(users);
  }catch(err){
    res.status(500).send('Error fetching users: ' + err.message);
  }
});

app.delete('/user' , async (req, res) => {
  try{
    const email = req.body.email;
    await User.findOneAndDelete({emailId: email});
    res.send('User deleted successfully');
  }catch(err){
    res.status(500).send('Error deleting user: ' + err.message);
  }
});

app.patch('/user' , async (req, res) => {
  try{
    const email = req.body.email;
    const updateData = req.body;
    await User.findOneAndUpdate({emailId: email}, updateData);
    res.send('User updated successfully');
  }catch(err){
    res.status(500).send('Error updating user: ' + err.message);
  }
});

app.get('/feed' , async (req, res) => {
  try{
    const users = await User.find({});
    res.json(users);
  }catch(err){
    res.status(500).send('Error fetching feed: ' + err.message);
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
