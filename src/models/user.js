const mongoose = require("mongoose")
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const userSchema = new mongoose.Schema({
    firstName: { type: String , 
        required: true,
        minLength: 4,
        maxLength: 50
    },
    lastName: { type: String},
    emailId: { type: String, 
        required: true, 
        unique: true, 
        trim:true, 
        lowercase:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid email address: " +value);
            }
        }
    },
    password: { type: String, required: true},
    age:{
        type:Number,
        min: 18
    },
    gender:{
        type: String,
        validate(value){
            if(!["male","female","others"].includes(value)){
                throw new Error("Gender data is not valid");
            }
        }
    },
    photoUrl:{
        type:String,
        default:"https://thumbs.dreamstime.com/z/default-avatar-profile-icon-grey-photo-placeholder-women-default-avatar-profile-icon-grey-photo-placeholder-illustrations-vectors-99724605.jpg?ct=jpeg"
    },
    about:{
        type:String,
        default: "This is a default about of the user!"
    },
    skills:{
        type:[String]
    }
},{timestamps: true});

userSchema.methods.getJWT = async function () {
    const user = this;

    const token = await jwt.sign({_id: user._id}, "DEV@Tinder&620", {expiresIn: "7d"});
    return token;
};

userSchema.methods.validatePassword = async function(passwordInputByUser){
    const user = this;
    const passwordHash = user.password;

    const isPasswordValid = await bcrypt.compare(passwordInputByUser, passwordHash);
    return isPasswordValid;
}
module.exports = mongoose.model("User", userSchema);