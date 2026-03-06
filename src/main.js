import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import showToast from '@/components/toast/index.js'

showToast('main.js ==> 哈哈哈')

const app = createApp(App)

app.use(createPinia())
app.use(router);

(async () => {
  // await new Promise(resolve => setTimeout(resolve, 3000));
  window.xx = 123
  app.mount('#app')
})()