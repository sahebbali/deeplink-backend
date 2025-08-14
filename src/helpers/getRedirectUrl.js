const {
	androidPackage,
	playStoreUrl,
	appStoreUrl,
	fallbackUrl,
} = require("../config/env");

const getRedirectUrl = (deviceInfo, stream_id, host_avatar) => {
	let hostAvatar = host_avatar || "";

	const encodedHostAvatar = encodeURIComponent(hostAvatar || "");

	// For Android - Use proper intent format
	const androidIntent = `intent://stream?stream_id=${stream_id}&host_avatar=${encodedHostAvatar}#Intent;scheme=deeplink-backend;package=${
		androidPackage || "com.deeplink-backend"
	};S.browser_fallback_url=${encodeURIComponent(
		playStoreUrl ||
			"https://play.google.com/store/apps/details?id=com.deeplink-backend"
	)};end`;

	// For iOS
	const iosScheme = `deeplink-backend://stream?stream_id=${stream_id}&host_avatar=${encodedHostAvatar}`;

	return {
		androidScheme: `deeplink-backend://stream?stream_id=${stream_id}&host_avatar=${encodedHostAvatar}`,
		androidIntent: androidIntent,
		iosScheme: iosScheme,
		androidStoreUrl:
			playStoreUrl ||
			"https://play.google.com/store/apps/details?id=com.deeplink-backend",
		iosStoreUrl: appStoreUrl || "",
		fallbackUrl: fallbackUrl || "https://deeplink-backend.net",
		platform: deviceInfo.isAndroid
			? "android"
			: deviceInfo.isIOS
			? "ios"
			: "web",
	};
};

module.exports = getRedirectUrl;
