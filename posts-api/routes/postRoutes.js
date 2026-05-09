const express = require("express");

const router = express.Router();

const postController =
require("../controllers/postController");

router.get(
    "/getPostsUploaded",
    postController.getPostsUploaded
);

module.exports = router;