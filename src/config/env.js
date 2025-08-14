// config/env.js

const dotenv = require("dotenv");

dotenv.config();
console.log("mongodb url", process.env.MONGODB_URI);
// Export as a config object
module.exports = {
  nodeEnv: process.env.NODE_ENV,
  port: process.env.PORT,
  dbUri: process.env.MONGODB_URI,
  appDomain: process.env.APP_DOMAIN,
  androidPackage: process.env.ANDROID_PACKAGE,
  iosAppId: process.env.IOS_APP_ID,
  playStoreUrl: process.env.PLAY_STORE_URL,
  appStoreUrl: process.env.APP_STORE_URL,
  fallbackUrl: process.env.FALLBACK_URL,
};
