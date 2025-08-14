const { createLink, getLink } = require("../../helpers/link");
const { appDomain } = require("../../config/env");
const generateShortId = require("../../helpers/utils/generateShortId");
const { GeneralApiResponse, BadRequestException } = require("../../exception");

const createLinkController = async (req, res) => {
	const { type, stream_id, host_avatar } = req.body;

	if (!stream_id) {
		throw new BadRequestException("Stream ID is required");
	}

	const linkExist = await getLink({
		stream_id,
	});

	if (linkExist) {
		return new GeneralApiResponse({
			msg: "Link already exists",
		});
	}

	const short_id = generateShortId();
	const original_url = `${appDomain}/link/?type=${type}&stream_id=${stream_id}&host_avatar=${encodeURIComponent(
		host_avatar || ""
	)}`;

	const link = await createLink({
		short_id,
		original_url,
		stream_id,
		host_avatar,
		type,
	});

	if (!link) {
		throw new BadRequestException(
			"Failed to create link. Please try again later."
		);
	}

	const short_url = `${appDomain}/link/${short_id}`;

	const data = {
		short_url,
		short_id,
		original_url,
	};

	return new GeneralApiResponse({
		msg: "link created",
		data,
	});
};

module.exports = createLinkController;
