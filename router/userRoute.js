const express = require('express')

const userController = require('../controllers/userController')

const userRouter = express.Router()

userRouter.post('/api/register',userController.registerUser)

userRouter.post('/api/login',userController.loginUser)


module.exports = userRouter