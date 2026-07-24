import { createApp } from "vue";
import App from "./App.vue";
import router from "./router"; // Ensure this matches the directory and file name
import "./style.css"; // Importing the global style sheet
import "@fortawesome/fontawesome-free/css/all.css";
import "@fortawesome/fontawesome-free/css/fontawesome.css";
import reveal from "./directives/reveal";

document.documentElement.classList.add("js-motion");

createApp(App).directive("reveal", reveal).use(router).mount("#app");
