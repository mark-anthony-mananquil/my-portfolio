<template>
  <div>
    <NavBar />
    <section class="section-padding bg-black text-white">
      <div v-reveal class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4 text-green-500">Testimonials</h2>
        <p class="text-gray-400 text-lg">Read what others have to say about working with me.</p>
      </div>

      <!-- Testimonials Grid -->
      <div v-reveal="{ children: '.testimonial-card', stagger: 90 }" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        <!-- Example Testimonial Card -->
        <div v-for="(testimonial, index) in testimonials" :key="index"
          class="testimonial-card bg-gray-800 rounded-lg overflow-hidden shadow-lg p-6 flex flex-col items-center">
          <div class="mb-4 text-center">
            <div class="mb-4">
              <i class="fas fa-user-circle text-green-500 text-6xl"></i> <!-- User Icon -->
            </div>
            <h3 class="text-2xl font-bold mb-1">{{ testimonial.name }}</h3>
            <p class="text-green-400 text-sm mb-1 ">{{ testimonial.position }}</p>
            <p class="text-gray-400 text-sm">{{ testimonial.email }}</p>
            <!-- <p class="text-gray-400 text-sm">{{ testimonial.contactNumber }}</p> -->
          </div>
          <div class="text-gray-300 text-center">
            <p class="text-justify">{{ testimonial.message }}</p>
          </div>
        </div>
        <!-- Repeat similar cards for other testimonials -->
      </div>
    </section>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue';

export default {
  name: "Testimonials",
  components: {
    NavBar,
  },
  data() {
    return {
      testimonials: [
        {
          name: "Mylene Alday Olea",
          position: "Project Manager / Business Analyst at Twist Resources",
          email: "mylene.olea@tooltwist.com",
          contactNumber: "+1234567890",
          message: "It’s been incredible to witness Mark’s professional growth. His commitment to expanding his skill set & mastering new tech is evident in the quality of his work. His drive to learn and adapt has made a significant impact on our team’s capabilities. Alongside his technical expertise, Mark demonstrate remarkable leadership qualities. He actively mentor and support his colleagues. His leadership gas been a key factor in our team’s success."
        },
        {
          name: "Irwin Manatiga",
          position: "Backend Developer at Randem Group",
          email: "irwin.manatiga@randemgroup.com",
          contactNumber: "+1234567890",
          message: "I’ve had the privilege of working alongside Mark for a decade, and I can confidently say he is one of the most talented and dedicated  developers I’ve ever encountered. His technical expertise combined with his exceptional management skills make him a valuable asset to any team. He consistently delivers high-quality solutions and leading projects with precision."
        },
        {
          name: "Karel Mie Prado",
          position: "QA Engineering Specialist at Resonate",
          email: "karelp@resonatesolutions.com.au",
          contactNumber: "+0987654321",
          message: "Mark is one of the most competent, pro-active team mate that I have ever worked with in the Industry. He handles well all the  tasks, responsibility/ies assigned to him. He does not only excels in hard skills but also in soft skills, a well rounded professional indeed."
        },
        {
          name: "Chelsi Usi Hernandez",
          position: "Application Development Team Lead at Accenture",
          email: "chelsi.u.hernandez@accenture.com",
          contactNumber: "+0987654321",
          message: "Mark's one of the developer and leader that i worked with that is really worth of a big applause. His performance was commendable. Mark is very knowledgeable, not jus in C# but also in other programming languages. What I like most about Mark is his unwavering willingness to help teammates who are asking for assistance. In terms of quality, hee is very attentive even to minor details and deliery work with excellent quality"
        },
      ]
    };
  }
};
</script>

<style scoped>
/* Add padding to the container to create space on the left and right */
.max-w-7xl {
  padding-left: 1.5rem;
  /* 24px */
  padding-right: 1.5rem;
  /* 24px */
}

.bg-gray-800 {
  background-color: #2d2f34;
}

.rounded-lg {
  border-radius: 0.75rem;
}

.shadow-lg {
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.3);
}

/* Icon Styling */
.fas.fa-user-circle {
  margin-bottom: 10px;
}

.text-green-500 {
  color: #32CD32;
}

/* Text Styling */
.text-gray-300 {
  color: #d1d5db;
}

.text-gray-400 {
  color: #9ca3af;
}

.text-xl {
  font-size: 1.25rem;
}

.text-sm {
  font-size: 0.875rem;
}

.testimonial-card {
  position: relative;
  border: 1px solid transparent;
  transition:
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 320ms ease,
    box-shadow 420ms ease;
}

.testimonial-card::before {
  position: absolute;
  top: 16px;
  right: 22px;
  color: rgba(74, 222, 128, 0.12);
  content: "“";
  font-family: Georgia, serif;
  font-size: 7rem;
  line-height: 1;
  transition:
    color 320ms ease,
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.testimonial-card:hover {
  --motion-rest-transform: translateY(-8px);
  border-color: rgba(74, 222, 128, 0.45);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  transform: translateY(-8px);
}

.testimonial-card:hover::before {
  color: rgba(74, 222, 128, 0.25);
  transform: translateY(-5px) rotate(-4deg);
}

.testimonial-card .fa-user-circle {
  transition:
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    text-shadow 320ms ease;
}

.testimonial-card:hover .fa-user-circle {
  text-shadow: 0 0 24px rgba(74, 222, 128, 0.55);
  transform: scale(1.08);
}
</style>
