const express = require("express");

const app = express();

app.use("/admin",(req,res,next)=>{

    console.log("before isAdminValid Check");

    const token = "xyz";

    const isAdminValid = "xyz" == token;

    if(!isAdminValid){
        res.status(401).send("unauthorized User")
    }else{
        next();
    }

});

app.get("/admin/getUserData",(req,res,next) => {

    console.log("After isadminValid Check");
    res.send("Here is your data")

});

app.get("/admin/deleteUserData",(req,res) => {

    console.log("hellow from the admin router");
    res.send("Your data is deleted")

});


app.listen(3000,()=>{
    console.log("Hello from the server from 3000");
    
})