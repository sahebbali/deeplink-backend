const detectDevice = require("../../helpers/deviceDetector");
const { getLink, updateLink } = require("../../helpers/link");

const getShortLinkController = async (req, res) => {
	const { shortId: short_id } = req.params;

	const link = await getLink({ short_id });

	if (!link) {
		return res.status(404).send("Link not found");
	}

	const userAgent = req.get("User-Agent") || "";
	const deviceInfo = detectDevice(userAgent);

	link.clicks += 1;
	link.click_data.push({
		userAgent: req.get("User-Agent") || "",
		ip: req.ip,
		device: deviceInfo.device || "unknown",
		os: deviceInfo.os || "unknown",
		redirectedTo: link.original_url,
		timestamp: new Date(),
	});

	updateLink(link._id, {
		clicks: link.clicks,
		click_data: link.click_data,
	});

	return res.redirect(302, link.original_url);
};

module.exports = getShortLinkController;
