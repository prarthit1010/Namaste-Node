const express = require("express");

const app = express();


// app.use("/",(req,res)=>{
//     res.send("Universal Route");
// });


// reading the query parameter in routes
app.get("/user",(req,res)=>{
    console.log(req.query);
    
    res.send({firstname : "Prarthit", lastname : "Patel"});
});

//reading the dynemic routes
app.get("/user/:userid/:password",(req,res)=>{
    console.log(req.params);
    
    res.send({firstname : "Prarthit", lastname : "Patel"});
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