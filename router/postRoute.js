const express = require('express')

const postController = require('../controllers/postController')

const postRouter = express.Router()

postRouter.get('/api/posts',postController.getAllPosts)
postRouter.post('/api/posts',postController.addPosts)
postRouter.put('/api/posts/:id',postController.updatePost)




module.exports = postRouter