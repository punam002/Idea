const express = require("express");
const router = express.Router();

const ideaController = require("../controllers/ideaController");

// Routes
router.get("/", ideaController.getAllIdeas);
router.post("/", ideaController.createIdea);
router.put("/:id/like", ideaController.likeIdea);
router.delete("/:id", ideaController.deleteIdea);

module.exports = router;
