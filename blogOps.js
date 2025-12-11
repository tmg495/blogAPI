let speech = "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal. Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure. We are met on a great battle-field of that war. We have come to dedicate a portion of that field, as a final resting place for those who here gave their lives that that nation might live. It is altogether fitting and proper that we should do this. But, in a larger sense, we can not dedicate -- we can not consecrate -- we can not hallow -- this ground. The brave men, living and dead, who struggled here, have consecrated it, far above our poor power to add or detract. The world will little note, nor long remember what we say here, but it can never forget what they did here. It is for us the living, rather, to be dedicated here to the unfinished work which they who fought here have thus far so nobly advanced. It is rather for us to be here dedicated to the great task remaining before us -- that from these honored dead we take increased devotion to that cause for which they gave the last full measure of devotion -- that we here highly resolve that these dead shall not have died in vain -- that this nation, under God, shall have a new birth of freedom -- and that government of the people, by the people, for the people, shall not perish from the earth."
let postArray = [
    {
        id: "1234",
        title: "Gettysburg Address",
        author: "Abraham Lincoln",
        publicationDate: "11-19-1863",
        readTime: Math.ceil(speech.length / 200),
        content: speech,
        likes: 0,
        comments: [
            {
                id: "1234-2345",
                author: "Charles Sumner",
                content: "The world noted at once what he said, and will never cease to remember it. The battle itself was less important than the speech."
            }
        ],
        tags: [
            "history",
            "war",
            "freedom",
            "presidents"
        ]
    },
    {
        id: "5678",
        title: "The Other Gettysburg Address",
        author: "Plagiarist",
        publicationDate: "12/11/2025",
        readTime: Math.ceil(speech.length / 200),
        content: speech,
        likes: 0,
        comments: [
            {
                id: "5678-9123",
                author: "Abraham Lincoln",
                content: "Seems familiar."
            }
        ],
        tags: []
    }
]

const getAllPosts = function() {
    return postArray
}

const getPost = function(id) {
    const post = postArray.find((post) => post.id == id)
    if (!post) {
        throw new Error('Post not found')
    }
    return post
}

const addPost = function(post) {
    if (!post?.title || !post?.author || !post.content) {
        throw new Error("Missing or invalid JSON.")
    }

    try {
        const title = post.title
        const author = post.author
        const content = post.content
        const publicationDate = new Date()
        const readTime = Math.ceil(content.length / 200)
        const likes = 0
        const comments = []
        let id = 0
        do
            id = Math.floor(Math.random() * 10000)
        while ((postArray.findIndex((post) => post.id == id)) != -1)
        let newPost = {
            id,
            title,
            author,
            content,
            publicationDate,
            readTime,
            likes,
            comments
        }
        postArray.push(newPost)
        return newPost
    } catch (e) {
        throw new Error("Failed to add post.")
    }
}

const updatePost = function(body, id) {
    if (!body) {
        throw new Error('Missing or invalid JSON.')
    }
    let index = postArray.findIndex((post) => post.id == id)
    let oldPost = postArray[index]

    let title = body.title == undefined ? oldPost.title : body.title
    let author = body.author == undefined ? oldPost.author : body.author
    let content = body.content == undefined ? oldPost.content : body.content
    
    let publicationDate = oldPost.publicationDate
    let readTime = Math.ceil(content.length / 200)
    let likes = oldPost.likes
    let comments = oldPost.comments

    let newPost = {id, title, author, content, publicationDate, readTime, likes, comments}
    postArray.splice(index, 1, newPost)
    return newPost
}

const deletePost = function(id) {
    const index = postArray.findIndex((post) => post.id == id)
    if (index == -1) {
        throw new Error('No such post exists.')
    }
    postArray.splice(index, 1)
}

const likePost = function(id) {
    const index = postArray.findIndex((post) => post.id == id)
    if (index == -1) {
        throw new Error('No such post exists.')
    }
    let post = postArray[index]
    Object.defineProperty(post, "likes", {value: post.likes + 1})
    postArray.splice(index, 1, post)
    return post.likes
}

const commentPost = function(comment, id) {
    if (!comment?.author || !comment.content) {
        throw new Error("Missing or invalid JSON.")
    }
    let index = postArray.findIndex((post) => post.id == id)
    if (index == -1) {
        throw new Error("Post not found")
    }
    try {
        let post = postArray[index]
        let commentsThread = post.comments

        const author = comment.author
        const content = comment.content
        let commentId = 0
        do {
            commentId = Math.floor(Math.random() * 10000)
        } while ((commentsThread.findIndex((comment) => comment.id == commentId)) != -1)
        commentId = id + '-' + commentId
        const newComment = {
            id: commentId,
            author,
            content
        }
        commentsThread.push(newComment)
        Object.defineProperty(post, "comments", {value: commentsThread})
        postArray.splice(index, 1, post)
        return post
    } catch (e) {
        throw new Error('Failed to post comment.')
    }
}

const getComments = function(id) {
    let index = postArray.findIndex((post) => post.id == id)
    if (index == -1) {
        throw new Error("Post not found")
    }
    const post = postArray[index]
    if (post.comments.length == 0) {
        throw new Error("Post has no comments")
    }
    return post.comments
}

const updateComment = function(body, commentID) {
    const postID = commentID.slice(0,4)
    let postIndex = postArray.findIndex((post) => post.id == postID)
    if (postIndex == -1) {
        throw new Error("Post not found")
    }
    const post = postArray[postIndex]
    let commentIndex = post.comments.findIndex((comment) => comment.id == commentID)
    if (commentIndex == -1) {
        throw new Error("Comment not found")
    }
    let comments = post.comments
    const comment = comments[commentIndex]
    let author = body.author == undefined ? comment.author : body.author
    let content = body.content == undefined ? comment.content : body.content
    let id = commentID
    const newComment = {id, author, content}
    comments.splice(commentIndex, 1, newComment)
    Object.defineProperty(post, "comments", {value: comments})
    postArray.splice(postIndex, 1, post)
    return newComment
}

const deleteComment = function(commentID) {
    const postID = commentID.slice(0,4)
    let postIndex = postArray.findIndex((post) => post.id == postID)
    if (postIndex == -1) {
        throw new Error("Post not found")
    }
    const post = postArray[postIndex]
    let commentIndex = post.comments.findIndex((comment) => comment.id == commentID)
    if (commentIndex == -1) {
        throw new Error("Comment not found")
    }
    let comments = post.comments
    comments.splice(commentIndex, 1)
    Object.defineProperty(post, "comments", {value: comments})
    postArray.splice(postID, 1, post)
}

const search = function(query) {
    if (!query) {
        throw new Error('Missing or invalid search term.')
    }
    
    const filteredPosts = postArray.filter((post) =>
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
    )
    return filteredPosts
}

const filter = function(author, tag) {
    if (!author && !tag) {
        throw new Error('Missing filter parameters.')
    }
    
    const filteredPosts = postArray.filter((post) =>
        post.author.toLowerCase() == author?.toLowerCase() ||
        post.tags.includes(tag?.toLowerCase())
    )

    return filteredPosts
}

module.exports = {
    getAllPosts,
    getPost,
    addPost,
    updatePost,
    deletePost,
    likePost,
    commentPost,
    getComments,
    updateComment,
    deleteComment,
    search,
    filter
}