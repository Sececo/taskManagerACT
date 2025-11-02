import { createApp } from 'vue'
import App from './App.vue'
import router from './controllers/router/index'


const app = createApp(App)
app.use(router)

app.mount('#app')
