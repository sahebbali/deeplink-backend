const { fallbackUrl } = require("../config/env");
const detectDevice = require("./deviceDetector");
const getRedirectUrl = require("./getRedirectUrl");

// Function 2: Handle the redirect logic and render appropriate response
const handleRedirect = async (req, res, linkData) => {
	try {
		const userAgent = req.get("User-Agent") || "";
		const deviceInfo = detectDevice(userAgent);
		const redirectInfo = getRedirectUrl(
			deviceInfo,
			linkData.stream_id,
			linkData.host_avatar
		);

		// Log analytics if it's a tracked link
		if (linkData.short_id && linkData._id) {
			linkData.clicks += 1;
			linkData.click_data.push({
				userAgent,
				ip: req.ip,
				device: deviceInfo.device,
				os: deviceInfo.os,
				redirectedTo: redirectInfo.platform,
			});
			await linkData.save();
		}

		// Render the deep link page
		return res.render("deeplinks", {
			og_title: "Join deeplink-backend Stream",
			og_description: `Join this live stream on deeplink-backend app`,
			og_url: req.originalUrl,
			og_image:
				linkData.host_avatar ||
				"https://deeplink-backend.net/default-image.jpg",
			android_deep_link: redirectInfo.androidScheme,
			android_intent: redirectInfo.androidIntent,
			ios_deep_link: redirectInfo.iosScheme,
			play_store_url: redirectInfo.androidStoreUrl,
			app_store_url: redirectInfo.iosStoreUrl,
			fallback_url: redirectInfo.fallbackUrl,
			deeplink_id: linkData.stream_id,
			custom_parameters: {
				stream_id: linkData.stream_id,
				host_avatar: linkData.host_avatar,
				type: linkData.type,
			},
		});
	} catch (error) {
		console.error("Error handling redirect:", error);
		res.redirect(fallbackUrl || "https://deeplink-backend.net");
	}
};

module.exports = handleRedirect;
