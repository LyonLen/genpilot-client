import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'
import 'virtual:uno.css'
import './style.css'
import App from './App.vue'
import router from './router/index'
import { useUserStore } from './stores/userStore'
import i18n from './locales'

const app = createApp(App)

// 全局注册Element Plus图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 创建并使用Pinia
const pinia = createPinia()
app.use(pinia)
app.use(i18n)
app.use(ElementPlus)
app.use(router)

// 全局初始化userStore，确保无论进入哪个页面都能获取用户状态
const userStore = useUserStore(pinia)
userStore.initializeUser()

app.mount('#app')
