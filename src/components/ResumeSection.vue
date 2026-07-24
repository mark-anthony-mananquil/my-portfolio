<template>
  <section class="resume-section section-padding bg-black text-white">
    <div class="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
      <!-- Section Header -->
      <div v-reveal class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          My <span class="text-green-500">Resume</span>
        </h2>
        <p class="text-gray-400 text-lg">
          Real <span class="text-green-500">Problem Solutions</span> Experience
        </p>
      </div>

      <!-- Timeline Grid -->
      <div v-reveal="{ children: '.resume-column', stagger: 140 }" class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <!-- Education Column -->
        <div class="resume-column px-2 md:px-4 lg:px-6">
          <h3 class="text-2xl font-bold mb-6">Education</h3>
          <div v-for="(edu, index) in education" :key="index" class="timeline-item relative mb-8">
            <div class="flex items-center">
              <div class="absolute left-0 top-2 h-full w-1 bg-green-500"></div>
              <button
                class="timeline-toggle text-green-500 text-2xl font-bold w-8 h-8 flex items-center justify-center bg-black border border-green-500 rounded-full ml-8 mb-2"
                :aria-expanded="edu.expanded"
                :aria-label="`${edu.expanded ? 'Collapse' : 'Expand'} ${edu.school}`"
                @click="toggleEdu(index)">
                <span>{{ edu.expanded ? '−' : '+' }}</span>
              </button>
              <div class="ml-4">
                <h4 class="text-xl font-semibold">{{ edu.school }}</h4>
                <p class="italic text-gray-400">{{ edu.course }} | {{ edu.duration }}</p>
              </div>
            </div>
            <transition name="fade">
              <p v-if="edu.expanded" class="text-gray-400 mt-2 ml-16 text-justify">
                {{ edu.description }}
              </p>
            </transition>
          </div>
        </div>

        <!-- Experience Column -->
        <div class="resume-column px-2 md:px-4 lg:px-6">
          <h3 class="text-2xl font-bold mb-6">Experience</h3>
          <div v-for="(exp, index) in experience" :key="index" class="timeline-item relative mb-8">
            <div class="flex items-center">
              <div class="absolute left-0 top-2 h-full w-1 bg-green-500"></div>
              <button
                class="timeline-toggle text-green-500 text-2xl font-bold w-8 h-8 flex items-center justify-center bg-black border border-green-500 rounded-full ml-8 mb-2"
                :aria-expanded="exp.expanded"
                :aria-label="`${exp.expanded ? 'Collapse' : 'Expand'} ${exp.company}`"
                @click="toggleExp(index)">
                <span>{{ exp.expanded ? '−' : '+' }}</span>
              </button>
              <div class="ml-4 experience-content">
                <h4 class="text-xl font-semibold company-title">{{ exp.company }}</h4>
                <p class="italic text-gray-400">{{ exp.title }} | {{ exp.duration }}</p>
              </div>
            </div>
            <transition name="fade">
              <p v-if="exp.expanded" class="text-gray-400 mt-2 ml-16 text-justify">
                {{ exp.description }}
              </p>
            </transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "ResumeSection",
  data() {
    return {
      education: [
        {
          school: "Systems Technology Institute (STI) College",
          course: "Bachelor of Science in Computer Science",
          duration: "2005 – 2009",
          description:
            "Gained comprehensive knowledge in computer science with a focus on software development, algorithms, and data structures. Graduated with honors and received the Best Thesis Award.",
          expanded: false,
        },
      ],
      experience: [
        {
          company: "Cloudemployee Philippines",
          title: "Senior .NET Backend Developer",
          duration: "March 2024 – Present ",
          description:
            "Specialize in API integrations, focusing on gateways for seamless connectivity between systems. Currently integrating Vamoos and Lemax into existing infrastructures, ensuring robust performance, security, and reliability. Utilize .NET technologies to develop and optimize backend services that support the scalability and efficiency of web applications.",
          expanded: false,
        },
        {
          company: "EMAPTA Philippines",
          title: "Senior Software Engineer",
          duration: "July 2023 – March 2024 ",
          description:
            "Led and managed development teams in building and delivering high-quality experience solutions applications. As a Delivery Manager and Scrum Master, facilitated Agile processes, ensured timely delivery, and maintained clear communication between stakeholders and development teams. Supported hands-on development by providing technical guidance, ensuring code quality, and driving best practices to optimize application performance, reliability, and scalability.",
          expanded: false,
        },
        {
          company: "Independent Contractor (Software Development)",
          title: "Senior .NET Developer",
          duration: "September 2022 – July 2023 ",
          description:
            "Specialized in developing and maintaining scalable microservices architecture for a fintech application, focusing on backend services. Ensured high performance, security, and reliability by implementing best practices in .NET development, including code quality, automated testing, and continuous integration. Collaborated closely with cross-functional teams to deliver robust, efficient solutions tailored to financial technology needs.",
          expanded: false,
        },
        {
          company: "Twist Resources Inc.",
          title: "Scrum Master",
          duration: "August 2021 – August 2022 ",
          description:
            "Led Scrum teams in the successful delivery of high-quality software products by facilitating Agile ceremonies, removing impediments, and fostering a culture of continuous improvement. Collaborated closely with product owners to prioritize backlog items, ensure alignment with business goals, and maintain optimal team velocity.",
          expanded: false,
        },
        {
          company: "Sumidenso Automotive Technologies Asia Corporation",
          title: "Expert Systems Developer",
          duration: "August 2010 – June 2021",
          description:
            "Worked on Integrated Harness System which is a manufacturing design CAD system to design wire harnesses as well as developed an application to manage the overall production of wiring harnesses from planning up to actual shipment to the customer.",
          expanded: false,
        },
      ],
    };
  },
  methods: {
    toggleEdu(index) {
      this.education[index].expanded = !this.education[index].expanded;
    },
    toggleExp(index) {
      this.experience[index].expanded = !this.experience[index].expanded;
    },
  },
};
</script>

<style scoped>
.resume-section {
  padding-top: 80px;
  padding-bottom: 80px;
}

.experience-content {
  text-align: left;
}

.company-title {
  margin-left: 0;
  padding-left: 0;
}

.timeline-item {
  transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
}

.timeline-item:hover {
  transform: translateX(5px);
}

.timeline-toggle {
  position: relative;
  z-index: 1;
  padding: 0;
  transition:
    color 280ms ease,
    background-color 280ms ease,
    box-shadow 280ms ease,
    transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.timeline-toggle:hover,
.timeline-toggle[aria-expanded="true"] {
  color: #020617;
  background: #4ade80;
  border-color: #4ade80;
  box-shadow: 0 0 22px rgba(74, 222, 128, 0.45);
  transform: scale(1.08);
}

.fade-enter-active,
.fade-leave-active {
  overflow: hidden;
  transition:
    opacity 360ms ease,
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Manage spacing consistency */
section {
  margin-top: 0;
  margin-bottom: 0;
}

/* Adjust padding for better spacing */
.grid>div {
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

@media (min-width: 1440px) {
  .resume-section {
    padding-top: 100px;
    padding-bottom: 100px;
  }
}

@media (max-width: 768px) {
  .resume-section {
    padding-top: 60px;
    padding-bottom: 60px;
  }
}
</style>
