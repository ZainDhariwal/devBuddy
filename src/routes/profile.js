const express = require('express');
const {userAuth} = require('../Middlewares/auth');

const profileRouter = express.Router();


profileRouter.get('/profile' ,userAuth, async (req, res) => {
    try{
        const user = req.user;
        res.json(user);
    }catch(err){
        res.status(500).send('Error fetching profile: ' + err.message);
    }
});


module.exports = {profileRouter};