const jwt = require('jsonwebtoken');
const User = require('../models/user');
const userAuth = async(req, res, next) => {
    const {token} = req.cookies;
    if(!token){
        return res.status(401).send('Unauthorized: No token provided');
    }
    try{
        const decoded = await jwt.verify(token, 'your_jwt_secret');
        const _id = decoded._id;
        const user = await User.findById(_id);
        if(!user){
            return res.status(404).send('User not found');
        }
        req.user = user;
        next();
    }catch(err){
        return res.status(401).send('Unauthorized: Invalid token');
    }
}

module.exports = {userAuth};