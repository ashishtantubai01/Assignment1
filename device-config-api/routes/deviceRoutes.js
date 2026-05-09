const express = require("express");

const router = express.Router();

const deviceController =
require("../controllers/deviceController");

router.get(
    "/deviceConfigNotification",
    deviceController.deviceConfigNotification
);

module.exports = router;