const Comment = require("../models/Comment");
const Idea = require("../models/Idea");

// 🔹 Add Comment to Idea
exports.addComment = async (req, res) => {
    try {
        const { author, text } = req.body;
        const { ideaId } = req.params;

        const newComment = new Comment({
            ideaId,
            author,
            text
        });

        await newComment.save();

        await Idea.findByIdAndUpdate(ideaId, {
            $push: { comments: newComment._id }
        });

        res.status(201).json(newComment);
    } catch (error) {
        res.status(500).json({ message: "Error adding comment" });
    }
};
