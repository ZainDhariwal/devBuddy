const express = require('express');
const {userAuth} = require('../Middlewares/auth');
const { validate } = require('../models/user');
const {validateEditUserData} = require('../utils/validation');
const bcrypt = require('bcrypt');

const profileRouter = express.Router();


profileRouter.get('/profile/view' ,userAuth, async (req, res) => {
    try{
        const user = req.user;
        res.json(user);
    }catch(err){
        res.status(500).send('Error fetching profile: ' + err.message);
    }
});


profileRouter.patch('/profile/edit', userAuth, async (req, res) => {
    try{
        validateEditUserData(req);
        const user = req.user;
        Object.keys(req.body).forEach((update) => {
            user[update] = req.body[update];
        });
        await user.save();
        res.json({message: 'Profile updated successfully' , user: user});
    }
    catch(err){
        res.status(500).send('Error updating profile: ' + err.message);
    }
});

profileRouter.patch('/profile/password-change', userAuth, async (req, res) => {
    try{
        const user = req.user;
        const {oldPassword , newPassword , confirmPassword} = req.body;
        const isPasswordMatch = await user.verifyPassword(oldPassword);
        if(!isPasswordMatch){
            return res.status(400).send('Old password is incorrect');
        }
        if(newPassword !== confirmPassword){
            return  res.status(400).send('New password and confirm password do not match');
        }
        const passwordHash = await bcrypt.hash(newPassword, 10);
        user.password = passwordHash;
        await user.save();
        res.json({message: 'Password changed successfully'});
    }catch(err){
        res.status(500).send('Error changing password: ' + err.message);
    }
});

module.exports = {profileRouter};