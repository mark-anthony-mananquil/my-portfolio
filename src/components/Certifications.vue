<template>
  <div>
    <NavBar />

    <section id="certifications" class="section-padding bg-black text-white">
      <div class="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div v-reveal class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold mb-4 text-green-500">Trainings & Certifications</h2>
          <p class="text-gray-400 text-lg">Explore my certifications and training courses completed over the years.</p>
        </div>

        <!-- Certifications Grid -->
        <div v-reveal="{ children: '.cert-card', stagger: 80 }" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/psm.png" alt="Professional Scrum Master I"
              class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">Professional Scrum Master I</h3>
              <p class="text-gray-400 text-sm mb-4">Scrum.org | March 13, 2022</p>
              <a href="https://www.scrum.org/certificates/772272" target="_blank"
                class="text-green-500 hover:underline">
                View Certificate
              </a>
            </div>
          </div>
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/vue.png" alt="Vue" class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">Vue - Complete Guide</h3>
              <p class="text-gray-400 text-sm mb-4">Udemy | November 18, 2021</p>
              <a href="https://www.udemy.com/certificate/UC-e872d369-a816-4272-80ca-66ecb205e1f2/" target="_blank"
                class="text-green-500 hover:underline">
                View Certificate
              </a>
            </div>
          </div>
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/angular.png" alt="Angular" class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">Angular - Complete Guide</h3>
              <p class="text-gray-400 text-sm mb-4">Udemy | May 26, 2023</p>
              <a href="https://www.udemy.com/certificate/UC-1635b945-b9d2-459f-aa72-08eecb257cd5/" target="_blank"
                class="text-green-500 hover:underline">
                View Certificate
              </a>
            </div>
          </div>
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/netcoreapi.png" alt="ASP.NET Core Web API"
              class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">ASP.NET Core Web API</h3>
              <p class="text-gray-400 text-sm mb-4">Udemy | December 1, 2022</p>
              <a href="https://www.udemy.com/certificate/UC-71cd4e92-7b75-4dcc-8eb6-88fe75425556/" target="_blank"
                class="text-green-500 hover:underline">
                View Certificate
              </a>
            </div>
          </div>
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/aws.png" alt="AWS" class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">AWS</h3>
              <p class="text-gray-400 text-sm mb-4">Udemy | June 7, 2023</p>
              <a href="https://www.udemy.com/certificate/UC-25ca4e62-ed2c-4262-b492-68ddd8c5bbad/" target="_blank"
                class="text-green-500 hover:underline">
                View Certificate
              </a>
            </div>
          </div>
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/webdev.png" alt="Responsive Web Development"
              class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">Responsive Web Development</h3>
              <p class="text-gray-400 text-sm mb-4">Udemy | December 28, 2023</p>
              <a href="https://www.udemy.com/certificate/UC-3ce32b19-57c0-401c-b6e4-4cabf28c0406/" target="_blank"
                class="text-green-500 hover:underline">
                View Certificate
              </a>
            </div>
          </div>
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/webdev2.png" alt="Ultimate Web Development"
              class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">Ultimate Web Development</h3>
              <p class="text-gray-400 text-sm mb-4">Scrum.org | August 15, 2024</p>
              <a href="https://www.udemy.com/certificate/UC-75185641-422e-43b0-9f0a-dccdf9343eb5/" target="_blank"
                class="text-green-500 hover:underline">
                View Certificate
              </a>
            </div>
          </div>
          <div class="cert-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6">
            <img src="@/assets/cert/ga.png" alt="Google Analytics For Beginners"
              class="w-full h-48 object-cover rounded-md mb-4">
            <div class="p-4">
              <h3 class="text-xl font-bold mb-2">Google Analytics For Beginners</h3>
              <p class="text-gray-400 text-sm mb-4">Google Academy | June 1, 2021</p>
              <a class="text-green-500 hover:underline">
                Available Upon Request
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue';
import Footer from '@/components/Footer.vue';

export default {
  name: "CertificationsSection",
  components: {
    NavBar,
    Footer
  }
};
</script>

<style scoped>
.cert-card {
  border: 1px solid transparent;
  transition:
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 320ms ease,
    box-shadow 420ms ease;
}

.cert-card:hover {
  --motion-rest-transform: translateY(-8px);
  border-color: rgba(74, 222, 128, 0.48);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  transform: translateY(-8px);
}

.grid img {
  margin: 0 auto;
  transition:
    filter 450ms ease,
    transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

.cert-card:hover img {
  filter: saturate(1.12);
  transform: scale(1.035);
}

.grid .p-4 {
  padding: 1rem 2rem;
}

.grid .p-4 h3 {
  text-align: center;
}

.grid .p-4 p {
  text-align: center;
  margin-bottom: 1rem;
}

.grid .p-4 a {
  display: block;
  text-align: center;
  margin-top: 1rem;
}
</style>
