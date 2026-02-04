const express = require("express");

const app = express();


app.use("/hellow",(resq,res)=>{
res.send("/hello  is go from the original path.......");
});

app.use("/test",(resq,res)=>{
res.send("hello /test is go from the original path.......");
});

app.use("/admin",(resq,res)=>{
res.send("hello /admin is go from the original path.......");
});

app.use("/test2",(resq,res)=>{
res.send("hello /test2 is go from the original path.......");
});

// app.use("/",(resq,res)=>{
// res.send("universal path.......");
// });




app.listen(3000,()=>{
    console.log("Hello from the server from 3333");
    
})