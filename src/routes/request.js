const express = require('express');
const {userAuth} = require('../Middlewares/auth');

const requestRouter = express.Router();

requestRouter.get('/sendConnectionRequest', userAuth , async (req, res) => {
    try{
        res.send('List of send connection requests');
    }catch(err){ 
        res.status(500).send('Error fetching users: ' + err.message);
    }
});

module.exports = {requestRouter};