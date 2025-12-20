const express = require('express');
const {userAuth} = require('../Middlewares/auth');
const User = require('../models/user');
const ConnectionRequest = require('../models/connectionRequest');
const user = require('../models/user');

const userRouter = express.Router();


const USER_SAFE_DATA = 'firstName lastName photoUrl age gender about skills';

userRouter.get('/user/request/recieved', userAuth, async (req, res) => {
    try{
        const userId = req.user._id;
        // simpler and correct query: match both toUserId and status
        const requests = await ConnectionRequest.find({
            toUserId: userId,
            status: 'interested'
        }).populate('fromUserId', 'firstName lastName');
        res.json(requests);
    }catch(err){
        res.status(500).send('Error fetching received requests: ' + err.message);
    }
});


userRouter.get('/user/connections' , userAuth, async (req, res) => {
    try{
        const userId = req.user._id;
        const connections = await ConnectionRequest.find({
            $or: [
                { fromUserId: userId, status: 'accepted' },
                { toUserId: userId, status: 'accepted' }
            ]
        }).populate('fromUserId toUserId', USER_SAFE_DATA);
        const data = connections.map(conn => {
            if (conn.fromUserId._id.toString() === userId.toString()) {
                return conn.toUserId;
            } else {
                return conn.fromUserId;
            }
        });
        res.json(data);
    }catch(err){
        res.status(500).send('Error fetching connections: ' + err.message);
    }
});

userRouter.get('/user/feed' , userAuth, async (req, res) => {
    try{

        const userId = req.user._id;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const excludedUserIds = await ConnectionRequest.find({
            $or: [
                { fromUserId: userId },
                { toUserId: userId }
            ]
        }).then(requests => {
            const ids = requests.map(req => {
                if (req.fromUserId.toString() === userId.toString()) {
                    return req.toUserId;
                } else {
                    return req.fromUserId;
                }
            });
            ids.push(userId);
            return ids;
        });

        const feedUsers = await User.find({
            _id: { $nin: excludedUserIds }
        }).select(USER_SAFE_DATA).skip(skip).limit(limit);

        res.json(feedUsers);
    }catch(err){
        res.status(500).send('Error fetching feed: ' + err.message);
    }
});

module.exports = {userRouter};