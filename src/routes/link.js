const express = require("express");
const router = express.Router();
const asyncWrapper = require("../exception/asyncWrapper");
const {
	createLinkController,
	getLinkController,
	getShortLinkController,
} = require("../controllers/link");

router.get("/", asyncWrapper(getLinkController));
router.post("/", asyncWrapper(createLinkController));
router.get("/:shortId", asyncWrapper(getShortLinkController));

module.exports = router;
