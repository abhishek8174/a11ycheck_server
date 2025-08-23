const {join} = require('path');

/**
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
  // Skip download in production (Render will use system Chrome)
  skipDownload: process.env.NODE_ENV === 'production' || process.env.PUPPETEER_SKIP_CHROMIUM_DOWNLOAD === 'true',
};