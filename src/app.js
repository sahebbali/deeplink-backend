if (process.env.DB_TLS == "true") {
	require("./config/db/withTLS");
} else {
	require("./config/db/withoutTLS");
}

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const apiV1 = require("./api-v1");

const { nodeEnv } = require("./config/env");

const app = express();
app.use(morgan("dev"));

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req, res) => {
	res.json({
		status: "OK",
		timestamp: new Date().toISOString(),
		mongodb:
			mongoose.connection.readyState === 1 ? "connected" : "disconnected",
	});
});

if (nodeEnv == "local") {
	app.use("/", apiV1);
} else {
	app.use("/", apiV1);
}

// error handler
app.use((err, req, res, next) => {
	const statusCode = err.code || 500;

	return res.status(statusCode).json({
		code: statusCode,
		status: err.status || "failed",
		msg: err.message || "Something went wrong!",
	});
});

module.exports = app;
