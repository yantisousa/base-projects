/**
 * main.js
 */
import { createApp } from "vue";
import App from "./App.vue";
import { registerPlugins } from "@/plugins";
import { createPinia } from "pinia";
// import PulseLoader from 'vue-spinner'
// Toast
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";
// Criar app
const app = createApp(App);
registerPlugins(app);
// app.component(PulseLoader)
// Registra o Toast globalmente
app.use(Toast);
app.use(createPinia());
app.mount("#app");
