const express = require("express");
const app = express();

// app.use(express.json());

// routes
app.get("/", (req, res) => {
    res.json({
        name: "rakhi",
    });
});

app.get("user/:id",(req,res)=>{
    res.json({
        id : req.params.id
    });
});

app.get("/search",(req,res)=>{
    const name = req.query.name;
    const age = req.query.age;
    res.json({
        name,
        age
    });
});

app.get("/user",(req,res)=>{
    const name = req.query.name;
    const age = req.query.age;
    res.json({
        name,
        age
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});