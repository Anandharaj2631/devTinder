const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();
const cookieParser = require("cookie-parser");
const User = require("../models/user");
const { validateSignupData } = require("../utils/validation");

router.use(cookieParser());

//Signup
router.post("/signup", async (req, res) =>{
    try{
        validateSignupData(req);
        const { firstName, lastName, emailId, password } = req.body;

        // Encrypt the password
        const passwordHash = await bcrypt.hash(password, 10);

        const user = new User({firstName, lastName, emailId, password:passwordHash });
        await user.save();
        res.send("User Added Successfully");
    }catch (err){
       // MongoDB duplicate key error code
        if (err.code === 11000) {
        return res.status(409).json({ error: 'An entry with this email already exists.' });
        }
        //res.status(500).json({ error: 'Server error' });
        res.status(400).send(err.message);
    }
   
});

//login
router.post("/login", async (req, res) =>{
    try{
        const { emailId, password } = req.body;

        const user = await User.findOne({emailId: emailId});
        if(!user){
            throw new Error("Invalid crendentials");
        }
        const isPasswordValid = await user.validatePassword(password);

        if(isPasswordValid){
            const token = await user.getJWT();
            res.cookie("token", token);
            res.send("Login Succesfully!!!");
        }else{
            throw new Error("Invalid crendentials");
        }

    }catch (err){
        res.status(400).send("Error: " + err.message);
    }
});


module.exports = router;