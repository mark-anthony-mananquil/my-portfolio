<template>
  <section id="about-me" class="about-me-section section-padding bg-black text-white flex items-center justify-center">
    <div class="container flex flex-col md:flex-row items-center justify-between">
      <!-- Left Section: Image -->
      <div v-reveal="{ variant: 'left' }" class="about-image-wrapper w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img src="@/assets/me-about.jpg" alt="Mark Anthony Mananquil"
          class="w-72 h-72 md:w-96 md:h-96 rounded-lg object-cover shadow-lg border-8 border-green-500" />
      </div>

      <!-- Right Section: Text Content -->
      <div v-reveal="{ variant: 'right', delay: 100 }" class="about-content-wrapper w-full md:w-1/2 text-left md:text-left">
        <h3 class="text-gray-400 uppercase mb-2">About Me</h3>
        <h2 class="text-3xl md:text-4xl font-bold mb-4 leading-tight">
          <span class="text-green-500">Quality-Oriented</span>, Disciplined <span class="text-green-500">Software
            Engineer</span>
        </h2>
        <p class="text-base md:text-lg text-gray-400 mb-6 text-justify leading-relaxed">
          With more than 13 years of experience in the development of software and solutions. I am a conscientious
          person
          who pays attention to details and is very passionate about software development. I am always willing and ready
          to learn new things/concepts. As a seasoned .NET developer, I bring a wealth of knowledge and expertise to
          every
          project.
        </p>
        <ul v-reveal="{ children: 'li', stagger: 75, delay: 160 }" class="list-none space-y-4">
          <li class="flex items-start">
            <span class="check-icon text-green-500 text-xl mr-3"><i class="fas fa-check"></i></span>
            <span>Designed and developed dynamic and engaging front-end user interfaces for web applications, leveraging
              my extensive .NET expertise.</span>
          </li>
          <li class="flex items-start">
            <span class="check-icon text-green-500 text-xl mr-3"><i class="fas fa-check"></i></span>
            <span>Engineered robust and scalable backend systems for web applications, utilizing my extensive .NET
              expertise to ensure high performance and reliability</span>
          </li>
          <li class="flex items-start">
            <span class="check-icon text-green-500 text-xl mr-3"><i class="fas fa-check"></i></span>
            <span>Integration of third-party services such as Onfido, Vamoos, Lemax used in financial and reservation
              services.</span>
          </li>
          <li class="flex items-start">
            <span class="check-icon text-green-500 text-xl mr-3"><i class="fas fa-check"></i></span>
            <span>Led Agile teams to deliver high-quality software solutions, utilizing my expertise in Scrum mastery to
              drive continuous improvement and ensure successful project outcomes.</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "AboutMeSection",
};
</script>

<style scoped>
.about-me-section {
  padding-top: 40px;
  padding-bottom: 40px;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  max-width: 1400px;
  /* Increase the max-width for better alignment */
  width: 100%;
  padding: 0 24px;
  box-sizing: border-box;
}

.about-image-wrapper,
.about-content-wrapper {
  flex: 1;
  margin: 10px;
}

.about-image-wrapper {
  position: relative;
}

.about-image-wrapper::before {
  position: absolute;
  width: min(80%, 390px);
  height: 80%;
  content: "";
  border: 1px solid rgba(74, 222, 128, 0.3);
  border-radius: 0.75rem;
  transform: translate(-18px, 18px);
  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

.about-image-wrapper img {
  position: relative;
  z-index: 1;
  transition:
    transform 650ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 650ms ease;
}

.about-image-wrapper:hover img {
  transform: translate(6px, -6px);
  box-shadow: 0 24px 60px rgba(34, 197, 94, 0.18);
}

.about-image-wrapper:hover::before {
  transform: translate(-24px, 24px);
}

.check-icon {
  display: inline-grid;
  flex: 0 0 30px;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 1px solid rgba(34, 197, 94, 0.45);
  border-radius: 50%;
  transition:
    color 280ms ease,
    background-color 280ms ease,
    transform 280ms ease;
}

li:hover .check-icon {
  color: #052e16;
  background: #4ade80;
  transform: rotate(-8deg) scale(1.08);
}

h2 {
  line-height: 1.2;
}

p {
  line-height: 1.6;
}

@media (min-width: 1440px) {
  .about-me-section {
    padding-top: 60px;
    padding-bottom: 60px;
  }
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
    text-align: center;
    padding: 0 16px;
  }

  .about-content-wrapper {
    text-align: left;
  }
}
</style>
