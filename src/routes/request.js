const express = require('express');
const {userAuth} = require('../Middlewares/auth');
const User = require('../models/user');
const ConnectionRequest = require('../models/connectionRequest');

const requestRouter = express.Router();

requestRouter.post('/request/send/:status/:userId', userAuth , async (req, res) => {
    try{
        fromUserId = req.user._id;
        toUserId = req.params.userId;
        const status = req.params.status;

        const allowedStatuses = ['ignored','interested'];
        if(!allowedStatuses.includes(status.toLowerCase())){
            return res.status(400).send('Invalid status value. Allowed values are: ' + allowedStatuses.join(', '));
        }
        //logic to check if toUserId exists
        const toUser = await User.findById(toUserId);
        if(!toUser){
            return res.status(404).send('User not found with id: ' + toUserId);
        }
        //logic to check if request already exists
        const existingRequest = await ConnectionRequest.findOne({
            $or:[
                {fromUserId, toUserId},
                {fromUserId: toUserId, toUserId: fromUserId}
            ]});
        if(existingRequest){
            return res.status(400).send('Connection request already sent to this user');
        }
        const connectionRequest = new ConnectionRequest({
            fromUserId,
            toUserId,
            status
        }); 
        await connectionRequest.save();
        res.send('Connection request sent successfully');
    }catch(err){ 
        res.status(500).send('Error fetching users: ' + err.message);
    }
});


requestRouter.post('/request/review/:status/:requestId', userAuth , async (req, res) => {
    try{
        const requestId = req.params.requestId;
        const status = req.params.status;

        const allowedStatuses = ['accepted', 'rejected'];
        if(!allowedStatuses.includes(status.toLowerCase())){
            return res.status(400).send('Invalid status value. Allowed values are: ' + allowedStatuses.join(', '));
        }
        const connectionRequest = await ConnectionRequest.findById(requestId);
        if(!connectionRequest){
            return res.status(404).send('Connection request not found with id: ' + requestId);
        }
        if(connectionRequest.toUserId.toString() !== req.user._id.toString()){
            return res.status(403).send('You are not authorized to review this connection request');
        }
        if(connectionRequest.status === 'accepted' || connectionRequest.status === 'rejected'){
            return res.status(400).send('Connection request has already been reviewed');
        }
        connectionRequest.status = status;
        await connectionRequest.save();
        res.send('Connection request ' + status + ' successfully');
    }catch(err){ 
        res.status(500).send('Error reviewing connection request: ' + err.message);
    }
});

requestRouter.get('/request/pending', userAuth, async (req, res) => {
    try{
        const userId = req.user._id;
        const requests = await ConnectionRequest.find({
            toUserId: userId,
            status: 'interested'
        }).populate('fromUserId', 'firstName lastName');
        res.json(requests);
    }catch(err){
        res.status(500).send('Error fetching pending requests: ' + err.message);
    }
});

module.exports = {requestRouter};