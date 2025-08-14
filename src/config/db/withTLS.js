const chalk = require("chalk");
const mongoose = require("mongoose");
const { dbUri } = require("../env");

mongoose
	.connect(dbUri, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	})
	.then(() => {
		console.log(chalk.bgGreen.white("MongoDB connected with TLS!"));
	})
	.catch((error) => {
		error.message = "MongoDB connection error: " + error.message;
		console.error(error);
		process.exit(1); // Exit on initial connection failure
	});

mongoose.connection.on("connected", () => {
	console.log("Mongoose connected to DB");
});

mongoose.connection.on("error", (error) => {
	error.message = "Mongoose runtime error: " + error.message;
	console.error(error);
	process.exit(1); // Exit on runtime errors as well
});

mongoose.connection.on("disconnected", () => {
	console.log("Mongoose connection is disconnected");
});

process.on("SIGINT", async () => {
	await mongoose.connection.close();
	process.exit(0);
});
