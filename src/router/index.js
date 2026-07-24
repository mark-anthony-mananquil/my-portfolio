import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import CertificationsPage from "../components/Certifications.vue";
import TestimonialsPage from "../components/Testimonials.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/certifications",
    name: "Certifications",
    component: CertificationsPage,
  },
  { path: "/testimonials", name: "Testimonials", component: TestimonialsPage },
  // Other routes...
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    }
    return { top: 0, behavior: "smooth" };
  },
});

export default router;
