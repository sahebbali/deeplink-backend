const server = require("./app");
const chalk = require("chalk");
const { port, nodeEnv } = require("./config/env");

server.listen(port, () => {
	nodeEnv == "production"
		? console.log(chalk.redBright("Server running on port " + port))
		: console.log(chalk.bgCyan.blueBright("Server running on port " + port));

	console.log(`🚀 deeplink-backend Server running on port ${port}`);
	console.log(`📱 Health check: http://localhost:${port}/health`);
	console.log(
		`🔗 AssetLinks: http://localhost:${port}/.well-known/assetlinks.json`
	);
});
