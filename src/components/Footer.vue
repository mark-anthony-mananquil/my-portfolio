<template>
  <footer class="bg-green-500 text-black py-4">
    <div class="container mx-auto text-center">
      <p class="text-sm">&copy; 2024 Mark Anthony Mananquil. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
footer {
  position: relative;
  overflow: hidden;
  color: #000000;
}

footer::before {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: "";
  background: linear-gradient(
    110deg,
    transparent 25%,
    rgba(255, 255, 255, 0.24) 50%,
    transparent 75%
  );
  transform: translateX(-110%);
  animation: footer-shine 8s ease-in-out infinite;
}

.container {
  max-width: 1200px;
  padding-left: 1rem;
  /* Adjust padding as needed */
  padding: 1.5rem 0;
  /* Adjust padding as needed */
}

.text-center {
  text-align: center;
}

@keyframes footer-shine {
  0%,
  65% {
    transform: translateX(-110%);
  }
  100% {
    transform: translateX(110%);
  }
}
</style>
