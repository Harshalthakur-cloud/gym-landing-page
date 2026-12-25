import {defineConfig} from '@playwright/test'
export default defineConfig({
  use:{channel:'chrome',baseURL:'http://127.0.0.1:4173',reducedMotion:'reduce'},
  webServer:{reuseExistingServer:true,command:'npm run preview -- --host 127.0.0.1 --strictPort',url:'http://127.0.0.1:4173'}
})
