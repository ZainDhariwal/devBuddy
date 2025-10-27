const validator = require('validator');

const validateSignUpData = (req) => {
    const {firstName , lastName , emailId , password} = req.body;

    if(!firstName || firstName.length <3 || firstName.length >50){
        throw new Error("First name is required and must be between 4 and 50 characters.");
    }

    if(lastName && (lastName.length >50)){
        throw new Error("Last name must be less than 50 characters.");
    }

    if(!emailId || !validator.isEmail(emailId)){
        throw new Error("A valid email ID is required.");
    }

    if(!password || !validator.isStrongPassword(password)){
        throw new Error("A strong password is required.");
    }
}

module.exports = {validateSignUpData};