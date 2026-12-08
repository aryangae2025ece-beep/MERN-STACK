const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const app = express();

dotenv.config();

connectDB();

app.get('/',(req,res) => {
    res.send("Get Route Is Working!");
})

app.post('/',(req,res) =>{
    res.send("Post Route Is Working");
})

app.put('/',(req,res) =>{
    res.send("Put Route Is Working");
})

app.delete('/',(req,res)=>{
    res.send("Delete Route Is Working");
})
app.listen(process.env.PORT,() => {
    console.log(`Server running on port http://localhost:${process.env.PORT}`);
})