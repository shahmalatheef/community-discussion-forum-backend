const jwt = require('jsonwebtoken')

const userMiddleware = (req,res,next) =>{
    const token = req.headers['authorization'].slice(7)
    console.log(token)
    if(token){
        try{
            const jwtVerify = jwt.verify(token,process.env.jwtKey) 
            console.log(jwtVerify);
            req.payload=jwtVerify.userMail
            next()
        }
        catch(err){
            res.status(400).json({message:"Token verification failed",err})
        }
    }
    else{
        res.status(401).json({message:"Unauthorized access"})
    }
}

module.exports = userMiddleware