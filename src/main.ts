import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import * as BootstrapVueNext from 'bootstrap-vue-next'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const app = createApp(App)

for (const [key, component] of Object.entries(BootstrapVueNext)) {
  app.component(key, component)
}
app.mount('#app')
