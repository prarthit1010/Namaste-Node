const express = require("express");

const app = express();


// app.use("/",(req,res)=>{
//     res.send("Universal Route");
// });

app.get("/test",(req,res)=>{
    res.send("hellow from the get");
});


app.post("/test",(req,res)=>{
    res.send("hellow from the post");
});

app.delete("/test",(req,res)=>{
    res.send("hellow from the delete");
});


app.listen(3000,()=>{
    console.log("Hello from the server from 3000");
    
})