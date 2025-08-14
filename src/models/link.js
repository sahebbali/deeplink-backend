const mongoose = require("mongoose");

const linkSchema = new mongoose.Schema(
	{
		short_id: {
			type: String,
			required: true,
			unique: true,
		},
		original_url: {
			type: String,
			required: true,
		},
		stream_id: {
			type: String,
			required: true,
		},
		host_avatar: {
			type: String,
			required: false,
		},
		type: {
			type: String,
			required: true,
		},
		clicks: {
			type: Number,
			default: 0,
		},
		click_data: [
			{
				timestamp: {
					type: Date,
					default: Date.now,
				},
				user_agent: String,
				ip: String,
				device: String,
				os: String,
				redirected_to: String,
			},
		],
	},
	{ timestamps: true, collection: "link" }
);

module.exports = mongoose.model("link", linkSchema);
