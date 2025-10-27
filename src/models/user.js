const  mongoose = require("mongoose");
const validator = require('validator');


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

const User = mongoose.model("User", userSchema);

module.exports = User;