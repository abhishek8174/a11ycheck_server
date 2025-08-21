const {join} = require('path');

/**
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
  // Don't download Chromium during npm install in production
  skipDownload: process.env.NODE_ENV === 'production',
};