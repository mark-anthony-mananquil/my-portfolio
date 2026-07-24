<template>
  <nav
    :class="['nav-shell p-4 md:p-6 w-full flex justify-center items-center border-b-2 border-green-500 shadow-md transition-all duration-300', { 'bg-black text-white': !scrolled, 'bg-green-500 text-black py-4 is-scrolled': scrolled }]"
    ref="navbar">
    <!-- Centered Navigation Links -->
    <ul class="nav-links flex w-full min-w-0 flex-wrap justify-center gap-x-4 gap-y-2 uppercase font-semibold tracking-wide text-sm md:text-base">
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/certifications">Trainings & Certifications</router-link></li>
      <li><router-link to="/testimonials">TESTIMONIALS</router-link></li>
      <li><router-link to="/#get-in-touch">GET IN TOUCH</router-link></li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: "NavBar",
  data() {
    return {
      scrolled: false,
    };
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
  methods: {
    handleScroll() {
      this.scrolled = window.scrollY > 50;
    },
  },
};
</script>

<style scoped>
nav {
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 1000;
  animation: nav-drop 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
  backdrop-filter: blur(16px);
}

nav a {
  position: relative;
  display: inline-block;
  color: inherit;
  text-decoration: none;
  transition:
    color 250ms ease,
    transform 250ms ease;
}

nav a::after {
  position: absolute;
  right: 0;
  bottom: -7px;
  left: 0;
  height: 2px;
  content: "";
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

nav a:hover {
  color: #a3e635;
  transform: translateY(-2px);
}

nav a:hover::after,
nav a.router-link-active::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav-shell.is-scrolled {
  box-shadow: 0 14px 40px rgba(34, 197, 94, 0.16);
}

@keyframes nav-drop {
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
