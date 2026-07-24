<template>
  <section class="services-section section-padding bg-black text-white">
    <!-- Section Header -->
    <div v-reveal class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold mb-4">
        My <span class="text-green-500">Special Services</span> For Your Business <span
          class="text-green-500">Development</span>
      </h2>
      <p class="text-gray-400 text-lg">
        Providing top-notch services to help your business thrive in the digital world.
      </p>
    </div>

    <!-- Services Grid -->
    <div
      v-reveal="{ children: '.service-card', stagger: 85 }"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-6 lg:px-8"
    >
      <!-- Service Card -->
      <div class="service-card bg-gray-800 rounded-lg p-8 text-center">
        <div class="text-green-500 mb-4 text-4xl">
          <i class="fas fa-laptop-code"></i>
        </div>
        <h3 class="text-xl font-bold mb-2">Web Development</h3>
        <p class="text-gray-400">
          Modern and mobile-ready websites that will help you reach all of your marketing goals.
        </p>
      </div>

      <!-- Service Card -->
      <div class="service-card bg-gray-800 rounded-lg p-8 text-center">
        <div class="text-green-500 mb-4 text-4xl">
          <i class="fas fa-users-cog"></i> <!-- Icon related to leadership and team management -->
        </div>
        <h3 class="text-xl font-bold mb-2">Agile Leadership</h3> <!-- Updated title -->
        <p class="text-gray-400">
          Lead teams through Agile methodologies, ensuring adaptability, collaboration, and continuous improvement.
        </p>
      </div>


      <!-- Service Card -->
      <div class="service-card bg-gray-800 rounded-lg p-8 text-center">
        <div class="text-green-500 mb-4 text-4xl">
          <i class="fas fa-mobile-alt"></i>
        </div>
        <h3 class="text-xl font-bold mb-2">App Development</h3>
        <p class="text-gray-400">
          Modern and mobile-ready applications that will help you reach all of your marketing goals.
        </p>
      </div>

      <!-- Service Card -->
      <div class="service-card bg-gray-800 rounded-lg p-8 text-center">
        <div class="text-green-500 mb-4 text-4xl">
          <i class="fas fa-server"></i>
        </div>
        <h3 class="text-xl font-bold mb-2">API Design / Integration</h3>
        <p class="text-gray-400">
          Developing highly secure, fast, and scalable REST APIs.
        </p>
      </div>

      <!-- Service Card -->
      <div class="service-card bg-gray-800 rounded-lg p-8 text-center">
        <div class="text-green-500 mb-4 text-4xl">
          <i class="fas fa-credit-card"></i>
        </div>
        <h3 class="text-xl font-bold mb-2">Payment Integration</h3>
        <p class="text-gray-400">
          Automate the process of payments to allow users to pay right on your platform.
        </p>
      </div>

      <!-- Service Card -->
      <div class="service-card bg-gray-800 rounded-lg p-8 text-center">
        <div class="text-green-500 mb-4 text-4xl">
          <i class="fas fa-chalkboard-teacher"></i>
        </div>
        <h3 class="text-xl font-bold mb-2">KYC Integration</h3>
        <p class="text-gray-400">
          Seamless KYC (Know Your Customer) integration, ensuring compliance, security, and efficiency in customer
          onboarding processes.
        </p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "ServicesSection",
};
</script>

<style scoped>
.services-section {
  /* Managed by section-padding */
}

.grid {
  padding-left: 0.5rem;
  /* Adds a little spacing to the grid columns */
  padding-right: 0.5rem;
  /* Adds a little spacing to the grid columns */
}

.service-card {
  position: relative;
  overflow: hidden;
  border: 1px solid transparent;
  transition:
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 320ms ease,
    box-shadow 420ms ease;
}

.service-card::before {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: "";
  background: linear-gradient(
    120deg,
    transparent 25%,
    rgba(74, 222, 128, 0.1) 48%,
    transparent 70%
  );
  transform: translateX(-110%);
  transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.service-card:hover {
  --motion-rest-transform: translateY(-9px);
  border-color: rgba(74, 222, 128, 0.5);
  transform: translateY(-9px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.32);
}

.service-card:hover::before {
  transform: translateX(110%);
}

.service-card i {
  transition:
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    text-shadow 320ms ease;
}

.service-card:hover i {
  text-shadow: 0 0 24px rgba(74, 222, 128, 0.7);
  transform: translateY(-4px) scale(1.12);
}

@media (min-width: 1440px) {
  .grid {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
</style>
