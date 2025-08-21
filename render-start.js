const puppeteer = require('puppeteer');

async function checkPuppeteerAndStart() {
  try {
    console.log('🔧 Checking Puppeteer Chrome installation...');
    
    const browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--single-process',
        '--no-zygote',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ],
      // Use the Chrome installed by the build command
      executablePath: process.env.NODE_ENV === 'production' 
        ? '/opt/render/project/src/chrome/chrome' 
        : undefined
    });
    
    console.log('✅ Puppeteer Chrome check passed!');
    await browser.close();
    
    // Start the main application
    require('./index.js');
    
  } catch (error) {
    console.error('❌ Puppeteer Chrome check failed:', error.message);
    console.log('🔄 Attempting with system Chrome...');
    
    try {
      // Fallback: try to launch without specific executable path
      const browser = await puppeteer.launch({
        headless: 'new',
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-gpu',
          '--single-process',
          '--no-zygote'
        ]
      });
      
      console.log('✅ System Chrome found and working!');
      await browser.close();
      
    } catch (fallbackError) {
      console.error('❌ System Chrome also failed:', fallbackError.message);
    }
    
    // Start the app anyway
    console.log('🚀 Starting application...');
    require('./index.js');
  }
}

checkPuppeteerAndStart();