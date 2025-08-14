const express = require("express");
const router = express.Router();
const path = require("path");
const RouteManager = require("./routes");

// Serve static files
router.use(
	"/.well-known",
	express.static(path.join(__dirname, "public/.well-known"))
);

router.use(express.static(path.join(__dirname, "public")));

// Routes
router.use("/link", RouteManager.linkRoutes);

module.exports = router;
