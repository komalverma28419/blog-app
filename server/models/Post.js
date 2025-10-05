const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PostSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [5, 'Title must be at least 5 characters long'],
    maxlength: [120, 'Title cannot be more than 120 characters long'],
  },
  imageURL: {
    type: String,
    required: false, // Optional field
    match: [/^https?:\/\/.+\..+/, 'Please enter a valid URL'],
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    minlength: [50, 'Content must be at least 50 characters long'],
  },
  author: {
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
  },
}, { timestamps: true }); // Adds createdAt and updatedAt

module.exports = mongoose.model('Post', PostSchema);