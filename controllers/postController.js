const post = require('../models/postSchema')

exports.getAllPosts = async(req,res)=>{
    try{
        const posts = await post.find()
        res.status(200).json({message:"Successfully get all posts",posts})
    }
    catch(err){
        res.status(500).json({message:"Error while get all posts",err})
    }
}

exports.addPosts = async(req,res)=>{
    const {title,description,category} = req.body

    try{
        const addPost = await post.create({title,description,category})
        
        res.status(201).json({message:"Successfully add post",addPost})
    }
    catch(err){
        res.status(500).json({message:"Error while adding posts",err})
    }
}


exports.updatePost=async(req,res)=>{
    const {id} = req.params
    try{
        const updatePost = await post.findOneAndUpdate({_id:id},req.body,{new:true})
        res.status(200).json({mesaage:"Post updated successfully",updatePost})
    }
    catch(err){
        res.status(500).json({mesaage:"Server Error",err})
    }
}