const express = require('express');
const {validateSignUpData} = require('../utils/validation');
const bcrypt = require('bcrypt');
const User = require('../models/user');


const authRouter = express.Router();

authRouter.post('/signup', async (req, res) => {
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


authRouter.post('/login', async (req, res) => {
    try{
        const {emailId, password} = req.body;
        const user = await User.findOne({emailId: emailId});
        if(!user){
            return res.status(400).send('Invalid email or password');
        }
        const isPasswordMatch = await user.verifyPassword(password);
        if(!isPasswordMatch){
            return res.status(400).send('Invalid email or password');
        }

        const token = await user.getJWT();
        res.cookie('token' , token);
        res.send('Login successful');  
    }catch(err){
        res.status(500).send('Error during login: ' + err.message);
    }
});


authRouter.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.send('Logout successful');
});


module.exports = {authRouter};