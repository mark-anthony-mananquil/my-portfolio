<template>
  <section
    class="hero-section bg-black text-white flex items-center justify-between px-6 md:px-12 lg:px-24"
    v-reveal="{ children: '.hero-motion', immediate: true, stagger: 105, maxDelay: 735 }"
  >
    <div class="hero-aurora hero-aurora-one" aria-hidden="true"></div>
    <div class="hero-aurora hero-aurora-two" aria-hidden="true"></div>
    <!-- Left Section: Text and Buttons -->
    <div class="content-wrapper w-full lg:w-7/12 text-left order-2 md:order-1">
      <!-- Intro Heading -->
      <h2 class="hero-motion eyebrow text-lg text-gray-400 uppercase mb-2">
        <span></span>Hello, My Name Is
      </h2>
      <!-- Name -->
      <h1 class="hero-motion text-3xl md:text-5xl font-bold mb-4 text-green-500">Mark Anthony Mananquil</h1>
      <!-- Job Title -->
      <p class="hero-motion text-lg md:text-xl text-gray-400 mb-6">Sr. Full Stack .NET Developer / Project Manager / Scrum
        Master</p>
      <!-- Intro Text -->
      <p class="hero-motion text-base md:text-lg text-gray-400 mb-8 text-justify">
        With over 13 years of experience in IT development, I have honed my skills in both project management and
        development. As a seasoned .NET developer, I bring a wealth of knowledge and expertise to every project.
      </p>

      <!-- Buttons -->
      <div class="hero-motion flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <!-- <a href="@/assets/CV.pdf" class="btn-green" download="CV.pdf">Download CV</a> -->
        <a href="/assets/mark-mananquil-cv.pdf" class="btn-green" download="mark-mananquil-cv.pdf">Download CV</a>

        <a href="#get-in-touch" class="btn-outline-green">Connect With Me</a>
      </div>

      <!-- Social Icons -->
      <div class="hero-motion mt-8 flex space-x-4">
        <a href="#" aria-label="GitHub" class="social-icon text-green-500 hover:text-white"><i class="fab fa-github text-2xl"></i></a>
        <a href="#" aria-label="LinkedIn" class="social-icon text-green-500 hover:text-white"><i class="fab fa-linkedin text-2xl"></i></a>
        <a href="#" aria-label="Email" class="social-icon text-green-500 hover:text-white"><i class="fas fa-envelope text-2xl"></i></a>
        <a href="#" aria-label="Twitter" class="social-icon text-green-500 hover:text-white"><i class="fab fa-twitter text-2xl"></i></a>
      </div>
    </div>

    <!-- Right Section: Image -->
    <div class="hero-motion image-wrapper w-full lg:w-5/12 flex justify-center mt-8 md:mt-0 order-1 md:order-2">
      <div class="portrait-wrap relative">
        <span class="portrait-orbit" aria-hidden="true"></span>
        <img src="@/assets/me.png" alt="Mark Anthony Mananquil"
          class="portrait w-64 h-64 md:w-96 md:h-96 lg:w-104 lg:h-104 rounded-full object-cover shadow-lg border-8 border-green-500" />
      </div>
    </div>

    <a href="#about-me" class="scroll-cue" aria-label="Scroll to the about section">
      <span>Explore</span>
      <i class="fas fa-arrow-down"></i>
    </a>
  </section>
</template>

<script>
export default {
  name: "HeroSection",
};
</script>

<style scoped>
/* Button Styles */
.btn-green {
  display: inline-block;
  padding: 12px 24px;
  font-size: 1.25rem;
  font-weight: bold;
  color: white;
  background-color: #32CD32;
  border-radius: 8px;
  text-decoration: none;
  text-align: center;
  box-shadow: 0 0 20px #32CD32;
  transition:
    box-shadow 0.3s ease-in-out,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.btn-green:hover {
  box-shadow: 0 0 30px #32CD32, 0 0 60px #32CD32;
  transform: translateY(-4px) scale(1.02);
}

.btn-outline-green {
  display: inline-block;
  padding: 12px 24px;
  font-size: 1.25rem;
  font-weight: bold;
  color: #32CD32;
  border: 2px solid #32CD32;
  border-radius: 8px;
  text-decoration: none;
  text-align: center;
  transition:
    background-color 0.3s ease-in-out,
    color 0.3s ease-in-out,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.btn-outline-green:hover {
  background-color: #32CD32;
  color: white;
  transform: translateY(-4px);
}

/* Social Icon Styles */
.social-icon {
  display: inline-block;
  padding: 10px;
  color: #32CD32;
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.1);
  transition:
    background-color 0.3s ease-in-out,
    color 0.3s ease-in-out,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.social-icon:hover {
  background-color: #32CD32;
  color: white;
  transform: translateY(-5px) rotate(-4deg);
}

.social-icon:hover i {
  animation: icon-pop 420ms ease;
}

.hero-section {
  position: relative;
  isolation: isolate;
  min-height: 680px;
  padding-top: 80px;
  padding-bottom: 40px;
  background-color: #000000;
  overflow: hidden;
}

.content-wrapper {
  position: relative;
  z-index: 2;
  max-width: 100%;
}

.image-wrapper {
  position: relative;
  z-index: 2;
  max-width: 300px;
  border-radius: 50%;
}

.eyebrow {
  display: flex;
  gap: 10px;
  align-items: center;
  letter-spacing: 0.12em;
}

.eyebrow span {
  display: inline-block;
  width: 36px;
  height: 2px;
  background: #22c55e;
  box-shadow: 0 0 12px rgba(34, 197, 94, 0.8);
}

.portrait-wrap {
  animation: float 6s ease-in-out infinite;
}

.portrait {
  position: relative;
  z-index: 1;
  transition:
    transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 700ms ease;
}

.portrait-wrap:hover .portrait {
  transform: scale(1.025) rotate(1deg);
  box-shadow: 0 0 55px rgba(34, 197, 94, 0.32);
}

.portrait-orbit {
  position: absolute;
  inset: -18px;
  border: 1px dashed rgba(74, 222, 128, 0.5);
  border-radius: 50%;
  animation: portrait-orbit 18s linear infinite;
}

.portrait-orbit::before {
  position: absolute;
  top: 9%;
  left: 7%;
  width: 12px;
  height: 12px;
  content: "";
  background: #a3e635;
  border-radius: 50%;
  box-shadow: 0 0 20px #a3e635;
}

.hero-aurora {
  position: absolute;
  z-index: -1;
  width: 340px;
  height: 340px;
  background: rgba(34, 197, 94, 0.11);
  border-radius: 50%;
  filter: blur(80px);
  animation: soft-pulse 8s ease-in-out infinite;
}

.hero-aurora-one {
  top: -190px;
  left: 14%;
}

.hero-aurora-two {
  right: -130px;
  bottom: -180px;
  animation-delay: -4s;
}

.scroll-cue {
  position: absolute;
  bottom: 24px;
  left: 50%;
  z-index: 3;
  display: flex;
  gap: 8px;
  align-items: center;
  color: #9ca3af;
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  text-decoration: none;
  text-transform: uppercase;
  transform: translateX(-50%);
}

.scroll-cue i {
  color: #22c55e;
  animation: cue-bounce 1.8s ease-in-out infinite;
}

@keyframes portrait-orbit {
  to {
    transform: rotate(360deg);
  }
}

@keyframes cue-bounce {
  0%,
  100% {
    transform: translateY(-2px);
  }
  50% {
    transform: translateY(5px);
  }
}

@media (min-width: 1440px) {
  .hero-section {
    padding-top: 120px;
    padding-bottom: 60px;
    max-width: 1400px;
  }

  .image-wrapper {
    max-width: 350px;
  }
}

@media (max-width: 768px) {
  .hero-section {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding-top: 40px;
    padding-bottom: 40px;
    min-height: auto;
  }

  .image-wrapper {
    max-width: 200px;
    margin-top: 20px;
  }

  .scroll-cue {
    display: none;
  }
}
</style>
