const express = require("express");
const connectDB = require("./config/database");
const cookieParser = require("cookie-parser");
const app = express();
const port = 8888;

app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);

connectDB()
.then(() =>{
    console.log("Database connection is established");
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}).catch(err =>{
    console.error("Database cannot be connected!!!");
});



