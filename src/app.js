const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");
const app = express();
const port = 8888;

app.use(express.json());

//Signup
app.post("/signup", async (req, res) =>{
    const user = new User(req.body);
    try{
        await user.save();
        res.send("User Added Successfully");
    }catch (err){
       // MongoDB duplicate key error code
       console.log(err.message)
        if (err.code === 11000) {
        return res.status(409).json({ error: 'An entry with this email already exists.' });
        }
        //res.status(500).json({ error: 'Server error' });
        res.status(400).send(err.message);
    }
   
});

// Find one record
app.get("/user", async (req ,res) =>{
    const userEmail = req.body.emailId;

    try{
        const user = await User.findOne({emailId : userEmail});
        if(!user){
            res.status(404).send("Users is not found")
        }else{
            res.send(user);
        }
        // const users = await User.find({emailId : userEmail});

        // if(users.length === 0){
        //     res.status(404).send("Users is not found")
        // }else{
        //     res.send(users);
        // }
    }catch (err){
        res.status(400).send("Something went wrong");
    }
});

//Feed API - Get all data from DB
app.get("/feed", async (req, res) =>{
    try{
        const users = await User.find({});
        res.send(users)
    }catch (err){
        res.status(400).send("Something went wrong");
    }
});

//Delete a user from DB
app.delete("/user", async (req, res) =>{
    const userId = req.body.userId;
    console.log(userId)
    try{
        const user = await User.findByIdAndDelete(userId);
        res.send(user);
    }catch (err){
        res.status(400).send("Something went wrong");
    }
});

//Update the user
app.patch("/user", async (req, res) =>{
    const userId = req.body.userId;
    const data = req.body;

    try{
        const user = await User.findByIdAndUpdate({_id: userId}, data,{
            runValidators: true
        });
        res.send("updated user successfully");
    }catch (err){
        res.status(400).send("Update Failed " + err);
    }
})


connectDB()
.then(() =>{
    console.log("Database connection is established");
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}).catch(err =>{
    console.error("Database cannot be connected!!!");
});



