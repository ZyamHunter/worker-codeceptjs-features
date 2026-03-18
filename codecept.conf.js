exports.config = {
  tests: './tests/*.js',
  output: './output',
  helpers: {
    Playwright: {
      url: 'https://demoqa.com',
      browser: 'chromium',
      show: false,
      waitForNavigation: 'domcontentloaded',
      windowSize: '1280x720',
      locale: 'en-US',
      userAgent: 'worker-codeceptjs-features/base',
      restart: true,
      keepCookies: false,
      keepBrowserState: false
    }
  },
  multiple: {
    profiles: {
      browsers: [
        {
          browser: 'chromium',
          windowSize: '1280x720',
          locale: 'en-US',
          userAgent: 'worker-codeceptjs-features/profile-1'
        },
        {
          browser: 'chromium',
          windowSize: '1366x768',
          locale: 'pt-BR',
          userAgent: 'worker-codeceptjs-features/profile-2'
        },
        {
          browser: 'chromium',
          windowSize: '1920x1080',
          locale: 'es-ES',
          userAgent: 'worker-codeceptjs-features/profile-3'
        }
      ]
    }
  },
  include: {},
  gherkin: {
    features: './features/*.feature',
    steps: ['./step_definitions/steps.js']
  },
  plugins: {
    screenshotOnFail: {
      enabled: true
    }
  },
  name: 'worker-codeceptjs-features'
};
