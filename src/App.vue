<!-- src/App.vue -->
<template>
  <div>
    <ScrollProgress />
    <Header />
    <router-view v-slot="{ Component, route }">
      <transition name="route" mode="out-in">
        <component :is="Component" :key="route.path" />
      </transition>
    </router-view>
    <Footer v-reveal="{ variant: 'up', threshold: 0.05 }" />
  </div>
</template>

<script>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import ScrollProgress from './components/ScrollProgress.vue';

export default {
  components: {
    Header,
    Footer,
    ScrollProgress,
  },
};
</script>

<style>
.route-enter-active,
.route-leave-active {
  transition:
    opacity 320ms ease,
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.route-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.route-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
