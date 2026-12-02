const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");
const { validateSignupData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require('jsonwebtoken');
const app = express();
const { userAuth } = require("./middleWare/auth");
const port = 8888;

app.use(express.json());
// For unsigned cookies
app.use(cookieParser());


//Signup
app.post("/signup", async (req, res) =>{
    try{
        //Validation of data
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
app.post("/login", async (req, res) =>{
    try{
        const { emailId, password } = req.body;
        const user = await User.findOne({emailId: emailId});
        if(!user){
            throw new Error("Invalid crendentials");
        }

        const isPasswordValid = await validatePassword(password);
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


//Profile
app.get("/profile", userAuth, async (req, res) =>{
    try{
        const user = req.user;
        res.send(user)
    } catch (err){
        res.status(400).send("Error: " + err.message);
    }
});

app.post("/sendConnectionRequest", userAuth, async (req, res) =>{

    console.log("Send connection request");

    res.send("Send connection is done");
});


connectDB()
.then(() =>{
    console.log("Database connection is established");
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}).catch(err =>{
    console.error("Database cannot be connected!!!");
});



