import { createApp } from 'vue'
import './tokens/primitive-tokens.css'
import './tokens/semantic-tokens.css'
import './style.css'
import router from './router';
import App from './App.vue'

createApp(App).use(router).mount('#app')
