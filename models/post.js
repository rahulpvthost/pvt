const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,'Please provide title for post']
    },
    content:{
        type:String,
        required:[true,'Please provide content for post']
    },
    category:{
        type:String,
        enum:['Question','Discussion','Projects'],
        default:'Question'
    },
    author:{
        type:mongoose.Schema.ObjectId,
        ref:'User',
        required:[true,'Post must belong to an author']
    },
    createdAt:{
        type: Date,
        default: Date.now
    },
    upvotes:[{
        type:mongoose.Schema.ObjectId,
        ref:'User',
    }],
    downvotes:[{
        type:mongoose.Schema.ObjectId,
        ref:'User',
    }],
    comments:[{
        type:mongoose.Schema.ObjectId,
        ref:'Comment',
    }],
    photos:[{
        type:mongoose.Schema.ObjectId,
        ref:'Photo',
    }],
    image: {
    type: String,
    default: ''
}
});
module.exports = mongoose.model('Post', postSchema)