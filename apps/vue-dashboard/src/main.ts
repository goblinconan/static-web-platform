import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { useThemeStore } from './stores/theme';
import 'element-plus/theme-chalk/base.css';
import 'element-plus/theme-chalk/dark/css-vars.css';
import 'element-plus/es/components/message/style/css';
import 'element-plus/es/components/message-box/style/css';
import './styles/global.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);

useThemeStore().init();

app.mount('#app');
