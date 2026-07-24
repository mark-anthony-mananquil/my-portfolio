<template>
  <section class="section-padding bg-black text-white py-12 px-4 ">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div v-reveal class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Latest <span class="text-green-500">Works</span>
        </h2>
        <p class="text-gray-400 text-lg">
          Explore My Popular <span class="text-green-500">Projects</span>
        </p>
      </div>
      <!-- Projects Grid -->
      <div v-reveal="{ children: '.project-card', stagger: 140 }" class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div v-for="(project, index) in projects" :key="index" class="project-card flex flex-col md:flex-row items-center">
          <!-- Project Image -->
          <div class="project-image w-full md:w-1/2 flex justify-center">
            <img :src="project.image" :alt="project.title" class="rounded-lg shadow-lg border-2 border-green-500" />
          </div>
          <!-- Project Details -->
          <div class="w-full md:w-1/2 mt-6 md:mt-0 md:ml-6 text-center md:text-left">
            <h3 class="text-xl font-semibold text-green-400">{{ project.type }}</h3>
            <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ project.title }}</h2>
            <p class="text-lg text-gray-400 mb-6">{{ project.description }}</p>
            <!-- <a href="#" class="text-green-500 text-2xl hover:underline">
              <i class="fas fa-arrow-right"></i>
            </a> -->
          </div>
        </div>
      </div>
      <!-- Confidentiality Note -->
      <div v-reveal="{ delay: 140 }" class="text-left mb-12">
        <p class="text-gray-500 text-sm italic">
          <span class="text-green-500 font-bold">NOTE:</span> Please note that due to corporate agreements and SLAs, I
          am unable to showcase most of my projects publicly. My experience primarily involves working with companies on
          internal or confidential projects.
        </p>
      </div>

    </div>
  </section>
</template>

<script>

import cvhousesImage from '@/assets/cvhouses.png';
import omnifoodImage from '@/assets/omnifood.png';

export default {
  name: "ProjectsSection",
  data() {
    return {
      projects: [
        {
          image: cvhousesImage,
          type: "Website",
          title: "CVHouses",
          description: "A real estate website for listing and selling houses.",
        },
        {
          image: omnifoodImage,
          type: "Website",
          title: "Omnifood",
          description: "A project website which demonstrates responsive design and stunning UI.",
        },
        // Add more projects here
      ],
    };
  },
};
</script>

<style scoped>
.project-card {
  padding: 1rem;
  border: 1px solid transparent;
  border-radius: 1rem;
  transition:
    border-color 350ms ease,
    background-color 350ms ease,
    transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
}

.project-card:hover {
  --motion-rest-transform: translateY(-6px);
  background: rgba(17, 24, 39, 0.55);
  border-color: rgba(74, 222, 128, 0.24);
  transform: translateY(-6px);
}

.project-image {
  overflow: hidden;
  border-radius: 0.5rem;
}

.project-image img {
  transition:
    transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 500ms ease;
}

.project-card:hover .project-image img {
  filter: saturate(1.12) contrast(1.03);
  transform: scale(1.07);
}
</style>
