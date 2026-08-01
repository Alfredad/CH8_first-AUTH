const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
dotenv.config();
const app = express();

const dbConnection = require("./src/config/db");
const userRoutes = require("./src/routes/user.routes");

// middleware

app.use(express.json());
app.use(morgan('dev'));



const port = process.env.PORT








app.get('/home',(req,res)=>{
    res.send('Welcome to home page')
    
})

// route

app.use("/api/users",userRoutes)



app.listen(port, () =>{
    dbConnection();
    console.log(`Server is running on port ${port}`);
    
})