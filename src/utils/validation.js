
const validator = require("validator");

const validateSignupData = (req) =>{
    const { firstName, lastName, emailId, password } = req.body;
    if(!firstName || !lastName){
        throw new Error("Please enter the FirstName & LastName");
    }
    else if(!validator.isEmail(emailId)){
        throw new Error("Please enter the valid email")
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Please enter the strong password");
    }
};

module.exports = {
    validateSignupData,
};