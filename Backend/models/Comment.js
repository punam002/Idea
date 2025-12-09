// DELETE THIS ENTIRE BACKEND FOLDER - It's duplicate
// MongoDB connection is already in /server/server.js
const commentSchema = new mongoose.Schema({
    ideaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Idea', required: true },
    author: { type: String, required: true }, // user name ya login user
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comment', commentSchema);
