const  mongoose = require("mongoose");
const validator = require('validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 50
    },
    lastName:{
        type: String,
        maxLength: 50
    },
    emailId: {
        type: String,
        lowercase: true, 
        required: true,
        unique: true,
        trim: true,
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error("Invalid Email :" + value)
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(value) {
            if (!validator.isStrongPassword(value)) {
                throw new Error("Enter a strong password :" + value)
            }
        }
    },
    age:{
        type: Number,
    },
    gender:{
        type:String,
        validate(value){
            if(!['male', 'female'].includes(value.toLowerCase())){
                throw new Error("Gender must be 'Male' or 'Female'");
            }
        }
    },
    photoUrl:{
        type:String
    },
    about:{
        type:String,
        default:"this is about me section"
    },
    skills:{
        type:[String]
    }
},{
    timestamps: true,
});

userSchema.methods.getJWT = async function(){
    const user = this;
    const token = await jwt.sign({_id: user._id}, 'your_jwt_secret' , {expiresIn: '7d'});
    return token;
}

userSchema.methods.verifyPassword = async function(password){
    const user =this;
    return await bcrypt.compare(password, user.password);
}

module.exports = mongoose.model("User", userSchema);