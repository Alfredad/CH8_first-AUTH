const mongoose = require("mongoose");



const dbUrl = process.env.MONGODB_URL

const dbConnection = async () =>{
try{
    await mongoose.connect(dbUrl)
    console.log("Connected to data base");
}catch(error){
    console.error("Error connecting to data base", error);
    process.exit(1);  
}
}

module.exports = dbConnection;



