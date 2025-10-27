const express = require('express');
const connectDB = require('./config/database');
const app = express();
const User = require('./models/user');
const {validateSignUpData} = require('./utils/validation');
const bcrypt = require('bcrypt');

app.use(express.json()); 

app.post('/signup', async (req, res) => {
  try{
    validateSignUpData(req);
    const passwordHash = await bcrypt.hash(req.body.password, 10); 
    const user = new User({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      emailId: req.body.emailId,
      password: passwordHash,
      age: req.body.age,
      gender: req.body.gender,
    });
    await user.save();
    res.send('User created successfully');
  }catch(err){
    res.status(500).send('Error creating user: ' + err.message);  
  }

});

app.post('/login', async (req, res) => {
  try{
    const {emailId, password} = req.body;
    const user = await User.findOne({emailId: emailId});
    if(!user){
      return res.status(400).send('Invalid email or password');
    }
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if(!isPasswordMatch){
      return res.status(400).send('Invalid email or password');
    }
    res.send('Login successful'); 
  }catch(err){
    res.status(500).send('Error during login: ' + err.message);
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

app.delete('/user/:userId' , async (req, res) => {
  try{
    const email = req.body.email;
    await User.findOneAndDelete({emailId: email});
    res.send('User deleted successfully');
  }catch(err){
    res.status(500).send('Error deleting user: ' + err.message);
  }
});

app.patch('/user/:userId' , async (req, res) => {
  try{
    const ALLOWED_UPDATES = ['skills' , 'age' , 'password' , 'photoUrl' , 'about'];
    const userId = req.params?.userId;
    const updateData = req.body;
    const isAllowed = Object.keys(updateData).every((k)=> ALLOWED_UPDATES.includes(k));
    if(!isAllowed){
      throw new Error('Invalid updates!');
    }
    await User.findOneAndUpdate({_id : userId}, updateData);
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
