const Idea = require("../models/Idea");

// 🔹 Get All Ideas
exports.getAllIdeas = async (req, res) => {
    try {
        const ideas = await Idea.find({});
        res.json(ideas);
    } catch (error) {
        res.status(500).json({ message: "Error fetching ideas" });
    }
};

// 🔹 Create New Idea
exports.createIdea = async (req, res) => {
    try {
        const { title, description, author } = req.body;
        const newIdea = new Idea({ title, description, author });
        await newIdea.save();
        res.status(201).json(newIdea);
    } catch (error) {
        res.status(500).json({ message: "Error adding idea" });
    }
};

// 🔹 Like Idea
exports.likeIdea = async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id);
        idea.likes += 1;
        await idea.save();
        res.json({ message: "Liked!", likes: idea.likes });
    } catch (error) {
        res.status(500).json({ message: "Error liking idea" });
    }
};

// 🔹 Delete Idea
exports.deleteIdea = async (req, res) => {
    try {
        await Idea.findByIdAndDelete(req.params.id);
        res.json({ message: "Idea deleted!" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting idea" });
    }
};
