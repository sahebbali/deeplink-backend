const { fallbackUrl } = require("../../config/env");
const handleRedirect = require("../../helpers/handleRedirect");
const { getLink } = require("../../helpers/link");

const getLinkController = async (req, res) => {
	const { type, stream_id, host_avatar } = req.query;

	if (!stream_id) {
		return res.redirect(fallbackUrl || "https://deeplink-backend.net");
	}

	const linkExist = await getLink({
		type,
		stream_id,
	});

	if (!linkExist) {
		return res.redirect(fallbackUrl || "https://deeplink-backend.net");
	}

	const linkData = {
		stream_id,
		host_avatar,
		type,
		short_id: null,
		_id: null,
		clicks: 0,
		click_data: [],
	};

	// Use handleRedirect function
	return handleRedirect(req, res, linkData);
};

module.exports = getLinkController;
