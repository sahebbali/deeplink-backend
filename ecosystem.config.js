module.exports = {
	apps: [
		{
			name:
				process.env.NODE_ENV === "production"
					? "deeplink-prod"
					: "deeplink-dev",
			script: "./src/server.js",
			instances: 1,
			exec_mode: "fork",
			env: {},
			log_file: "/dev/null",
			out_file: "/dev/null",
			error_file: "/dev/null",
		},
	],
};
