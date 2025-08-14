const UAParser = require("ua-parser-js");

const detectDevice = (userAgent) => {
	// Input validation and fallback
	if (!userAgent || typeof userAgent !== "string") {
		userAgent = "";
	}

	const parser = new UAParser(userAgent);
	const result = parser.getResult();

	// Extract basic information
	const deviceType = result.device.type || "desktop";
	const osName = result.os.name || "unknown";
	const browserName = result.browser.name || "unknown";

	// Enhanced mobile detection
	const mobileKeywords =
		/Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|webOS|Windows Phone/i;
	const tabletKeywords =
		/iPad|Android.*Tablet|Kindle|Silk|PlayBook|BB10.*Touch/i;

	// Platform detection
	const isAndroid = /Android/i.test(osName) || /Android/i.test(userAgent);
	const isIOS = /iOS/i.test(osName) || /iPhone|iPad|iPod/i.test(userAgent);
	const isWindows = /Windows/i.test(osName);
	const isMac = /Mac/i.test(osName);
	const isLinux = /Linux/i.test(osName);

	// Device type detection
	const isTablet = deviceType === "tablet" || tabletKeywords.test(userAgent);
	const isPhone =
		deviceType === "mobile" || (mobileKeywords.test(userAgent) && !isTablet);
	const isMobile =
		isPhone || isTablet || deviceType === "mobile" || deviceType === "tablet";
	const isDesktop = !isMobile;

	// Browser detection
	const isChrome = /Chrome/i.test(browserName);
	const isFirefox = /Firefox/i.test(browserName);
	const isSafari = /Safari/i.test(browserName) && !isChrome;
	const isEdge = /Edge/i.test(browserName);

	return {
		// Device classification
		device: deviceType,
		deviceType: isPhone ? "phone" : isTablet ? "tablet" : "desktop",

		// Operating system
		os: osName,
		osVersion: result.os.version || "unknown",

		// Browser information
		browser: browserName,
		browserVersion: result.browser.version || "unknown",

		// Platform flags
		isAndroid: isAndroid,
		isIOS: isIOS,
		isWindows: isWindows,
		isMac: isMac,
		isLinux: isLinux,

		// Device type flags
		isMobile: isMobile,
		isDesktop: isDesktop,
		isTablet: isTablet,
		isPhone: isPhone,

		// Browser flags
		isChrome: isChrome,
		isFirefox: isFirefox,
		isSafari: isSafari,
		isEdge: isEdge,

		// Hardware info
		deviceVendor: result.device.vendor || "unknown",
		deviceModel: result.device.model || "unknown",
		cpuArchitecture: result.cpu.architecture || "unknown",

		// Meta information
		userAgent: userAgent,
		timestamp: new Date().toISOString(),

		// Raw parser result for debugging
		raw: result,
	};
};

module.exports = detectDevice;
