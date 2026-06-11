import "sweetalert2/dist/sweetalert2.min.css";
import "@fortawesome/fontawesome-free/css/all.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "vue-navigation-bar/dist/vue-navigation-bar.css";
import "primevue/resources/primevue.min.css";
import "primeicons/primeicons.css";
import 'vue-cal/dist/vuecal.css'

import App from "./App.vue";
import router from "./router";
// import messages from "@intlify/unplugin-vue-i18n/messages";
import VueSignature from "vue-signature-pad";

import { createApp } from "vue";
import { usePrimeVue } from "@/plugins/primevue";
import { useDirective } from "@/plugins/project.directive";
import { useComponent, useLibComponent } from "@/plugins/project.component";
import { useLocales } from "./plugins/project.locales";
import { QrcodeStream, QrcodeDropZone, QrcodeCapture } from "vue-qrcode-reader";
import VueCal from 'vue-cal';
 


const app = createApp(App, { ref: "root" });
app.use(router); 
app.use(VueSignature);
app.use(QrcodeStream);
app.use(QrcodeCapture);
app.use(QrcodeDropZone);
app.use(VueCal);

usePrimeVue(app);
useDirective(app);
useLibComponent(app);
useComponent(app);
useLocales(app);
app.mount("#app");
