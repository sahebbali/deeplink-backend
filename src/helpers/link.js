const { Link } = require("../models");

module.exports = {
	createLink: async (obj) => {
		try {
			let newLink = await new Link(obj).save();
			return newLink;
		} catch (error) {
			console.error(JSON.stringify(error));
			return null;
		}
	},
	updateLink: async (
		filter,
		body,
		{ user: _user, comment: _comment } = {},
		opts = null
	) => {
		try {
			let updated = await Link.findOneAndUpdate(filter, body, {
				...opts,
				new: true,
			});
			return updated;
		} catch (error) {
			console.error(error);
			return null;
		}
	},
	deleteLink: async (
		filter,
		{ user: _user, comment: _comment } = {},
		opts = null
	) => {
		try {
			let deleted = await Link.findOneAndDelete(filter, {
				...opts,
			});
			return deleted;
		} catch (error) {
			console.error(error);
			return null;
		}
	},
	getLink: async (filter, projection = null, options = null) => {
		try {
			let found = await Link.findOne(filter, projection, options).lean();
			return found;
		} catch (error) {
			console.error(error);
			return null;
		}
	},
	findLink: async (filter, options = { sortObj: {}, skip: 0, limit: 20 }) => {
		const { sortObj, skip, limit } = options;
		const links = await Link.find(filter).sort(sortObj).skip(skip).limit(limit);
		const total = await Link.countDocuments(filter);
		return { total, links };
	},
};
