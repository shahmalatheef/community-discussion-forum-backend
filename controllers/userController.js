const user = require('../models/userSchema')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.registerUser = async(req,res)=>{
    const {username,email,password,phone} = req.body
    try{
        const existingUser = await user.findOne({email})
        if(existingUser){
            res.status(400).json({message:"User already exists!"})
        }
        else{
            const encryptedPassword =await bcrypt.hash(password,10)
            const newUser = await user.create({username,email,password:encryptedPassword,phone})
            res.status(201).json({message:"Registration Successfull",newUser})
        }
    }
    catch(err){
        res.status(500).json({message:"Server Error!",err})
    }
}


exports.loginUser = async(req,res)=>{
    const {email,password} = req.body
    try{
        const existingUser = await user.findOne({email})
        if(existingUser){
            const comparePassword = await bcrypt.compare(password,existingUser.password)
            if(comparePassword){
                const token = jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)
                console.log(token);
                res.status(200).json({message:"Login Successfull",existingUser})
            }
            else{
                res.status(401).json({message:"Incorrect Password!"})
            }
        }
        else{
            res.status(404).json({message:"User not found!"})
        }
    }
    catch(err){
        res.status(500).json({message:"Server Error!"+err})
    }
}


