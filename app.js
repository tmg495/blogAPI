const express = require('express')
const app = express()
const PORT = 3000
const blogOps = require('./blogOps.js')
const morgan = require('morgan')

app.use(morgan("dev"))
app.use(express.json())

app.get('/posts', (req, res) => {
    const posts = blogOps.getAllPosts()
    res.json(posts)
})

app.get('/posts/:id', (req, res) => {
    try {
        const post = blogOps.getPost(req.params.id)
        res.json(post)
    } catch (e) {
        res.status(404).send(e.message)
    }
})

app.post('/posts', (req, res) => {
    try {
        const newPost = blogOps.addPost(req.body)
        res.status(201).json(newPost)
    } catch (e) {
        res.status(400).send(e.message)
    }
})

app.put('/posts/:id', (req, res) => {
    try {
        const updatedPost = blogOps.updatePost(req.body, req.params.id)
        res.json(updatedPost)
    } catch (e) {
        res.status(400).send(e.message)
    }
})

app.delete('/posts/:id', (req, res) => {
    try {
        blogOps.deletePost(req.params.id)
        res.send('Post deleted successfully')
    } catch (e) {
        res.status(400).send(e.message)
    }
})

app.post('/posts/:id/like', (req, res) => {
    try {
        const likes = blogOps.likePost(req.params.id)
        res.json({likes: likes})
    } catch (e) {
        res.status(404).send(e.message)
    }
})

app.post('/posts/:id/comment', (req, res) => {
    try {
        const updatedPost = blogOps.commentPost(req.body, req.params.id)
        res.json(updatedPost)
    } catch (e) {
        const errorCode = e.message == "Post not found" ? 404 : 400
        res.status(errorCode).send(e.message)
    }
})

app.get('/posts/:id/comments', (req, res) => {
    try {
        const comments = blogOps.getComments(req.params.id)
        res.json(comments)
    } catch (e) {
        res.status(404).send(e.message)
    }
})

app.put('/comments/:commentId', (req, res) => {
    try {
        const updatedComment = blogOps.updateComment(req.body, req.params.commentId)
        res.json(updatedComment)
    } catch (e) {
        res.status(404).send(e.message)
    }
})

app.delete('/comments/:commentId', (req, res) => {
    try {
        blogOps.deleteComment(req.params.commentId)
        res.send("Comment deleted.")
    } catch (e) {
        res.status(404).send(e.message)
    }
})

app.get('/search', (req, res) => {
    try {
        const results = blogOps.search(req.query.query)
        res.json(results)
    } catch (e) {
        res.status(400).send(e.message)
    }
})

app.get('/filter', (req, res) => {
    try {
        const results = blogOps.filter(req.query.author, req.query.tag)
        res.json(results)
    } catch (e) {
        res.status(400).send(e.message)
    }
})

app.use((err, req, res, next) => {
    res.status(500).send("Internal Service Error")
})

app.use((req, res, next) => {
    res.status(404).send("Page not found.")
})

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})