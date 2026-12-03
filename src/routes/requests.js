const express = require("express");
const router = express.Router();

const { userAuth } = require("../middleWare/auth");

router.post("/sendConnectionRequest", userAuth, async (req, res) =>{

    console.log("Send connection request");

    res.send("Send connection is done");
});


module.exports = router;