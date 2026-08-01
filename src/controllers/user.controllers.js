const User = require("../models/user.models");
const bcrypt = require("bcryptjs");



const signUp = async (req,res)=>{
const{firstName,lastName,email,password}=req.body;

    try{
if(!firstName || !lastName || !password || !email){
    return res.status(400).json({message: "All fields are required"})
}
    const existingUser = await User.findOne({email})
    if(existingUser){
        return res.status(400).json({message:"User already exist"})}

        const hashedpassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({firstName,lastName,email,password:hashedpassword});

        return res.status(201).json({message: "User created successfully", user:newUser})
}
    catch(e){
        console.error("Error fetching user");
        
        return res.status(500).json({message: "Internal server error"})
    }
}

const signIn = async (req,res) =>{
    const{email, password} = req.body
    try{
        if(!email || !password){
            return res.status(400).json({message:"Email and password are required"})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message: "Invalid email or password"})
       }
        //if(user.password !==password){
           // return res. status(400).json({message: " invalid password or email"})
       // }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message: "Invalid email or password"})
        }
        return res.status(200).json({message:"User signed in successfully", user})
    }catch(e){
        console.error("Error in fecthing the user");
        return res.status(500).json({ message: "Internal server error"})
    }
}

module.exports = {
    signUp,
    signIn,
}