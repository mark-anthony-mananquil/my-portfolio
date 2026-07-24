<template>
  <div class="scroll-progress" aria-hidden="true">
    <span :style="{ transform: `scaleX(${progress})` }"></span>
  </div>
</template>

<script>
export default {
  name: "ScrollProgress",
  data() {
    return {
      progress: 0,
      ticking: false,
    };
  },
  mounted() {
    this.updateProgress();
    window.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onScroll, { passive: true });
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onScroll);
  },
  methods: {
    onScroll() {
      if (this.ticking) return;

      this.ticking = true;
      requestAnimationFrame(() => {
        this.updateProgress();
        this.ticking = false;
      });
    },
    updateProgress() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      this.progress =
        scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    },
  },
};
</script>

<style scoped>
.scroll-progress {
  position: fixed;
  inset: 0 0 auto;
  z-index: 2000;
  height: 3px;
  pointer-events: none;
}

.scroll-progress span {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #22c55e, #a3e635);
  box-shadow: 0 0 14px rgba(34, 197, 94, 0.8);
  transform-origin: left;
  will-change: transform;
}
</style>
