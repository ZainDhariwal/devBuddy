const  mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName:{
        type: String,
        // required: true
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
    },
    Timestamps:true
});

const User = mongoose.model("User", userSchema);

module.exports = User;