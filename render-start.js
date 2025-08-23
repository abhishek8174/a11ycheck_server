const puppeteer = require('puppeteer');

async function createBrowserForRender() {
  const browserConfig = {
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox', 
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--disable-extensions',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-features=TranslateUI',
      '--disable-ipc-flooding-protection',
      '--memory-pressure-off',
      '--max_old_space_size=4096'
    ]
  };

  // For Render production, try system Chrome paths
  if (process.env.NODE_ENV === 'production') {
    const chromePaths = [
      '/usr/bin/chromium-browser',
      '/usr/bin/chromium', 
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable'
    ];

    for (const chromePath of chromePaths) {
      try {
        console.log(`🔍 Trying Chrome at: ${chromePath}`);
        const browser = await puppeteer.launch({
          ...browserConfig,
          executablePath: chromePath
        });
        console.log('✅ Successfully connected to system Chrome');
        await browser.close();
        process.env.CHROME_EXECUTABLE_PATH = chromePath;
        return;
      } catch (error) {
        console.log(`❌ Failed with ${chromePath}`);
        continue;
      }
    }
    console.log('⚠️ No system Chrome found, using default');
  }
}

async function startServer() {
  try {
    console.log('🔧 Setting up browser for Render...');
    await createBrowserForRender();
    console.log('🚀 Starting application...');
    require('./index.js');
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    console.log('🚀 Starting application anyway...');
    require('./index.js');
  }
}

startServer();