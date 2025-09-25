import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import PrimeVue from "primevue/config";
import i18n from './i18n';
import ToastService from 'primevue/toastservice'
import '@primeuix/styles';
import Aura from '@primevue/themes/aura';
import router from './router'
// 图标 & PrimeFlex
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';


const app = createApp(App)
app.use(PrimeVue, {
  ripple: true,
  theme: {
    preset: Aura,
    options: {
      dark: false
    }
  }
})
app.use(ToastService)
app.use(router)
app.use(i18n)
app.mount('#app')
