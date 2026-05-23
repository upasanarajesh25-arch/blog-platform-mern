const router = require("express").Router();
const Comment = require("../models/Comment");


// CREATE COMMENT
router.post("/", async (req, res) => {

  try {

    const newComment = new Comment({
      text: req.body.text,
      user: req.body.user,
      postId: req.body.postId
    });

    const savedComment = await newComment.save();

    res.status(201).json(savedComment);

  } catch (err) {

    console.log(err);

    res.status(500).json(err);

  }

});


// GET COMMENTS
router.get("/:postId", async (req, res) => {

  try {

    const comments = await Comment.find({
      postId: req.params.postId
    });

    res.status(200).json(comments);

  } catch (err) {

    console.log(err);

    res.status(500).json(err);

  }

});


// DELETE COMMENT
router.delete("/:id", async (req, res) => {

  try {

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json("Comment Deleted");

  } catch (err) {

    console.log(err);

    res.status(500).json(err);

  }

});

module.exports = router;