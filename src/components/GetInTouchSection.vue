<template>
  <section id="get-in-touch" class="section-padding bg-black text-white py-12 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div v-reveal class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Let's Connect
        </h2>
      </div>

      <!-- Content Grid -->
      <div v-reveal="{ children: '.contact-column', stagger: 140 }" class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <!-- Left Section: Description -->
        <div class="contact-column">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Partner with Me on Your <span class="text-green-500">Next Projects</span>
          </h2>
          <p class="text-gray-400 text-lg mb-8">
            Want to Discuss a Project or Consider Hiring Me? Contact me through email or a phone call.
          </p>
          <ul class="space-y-4 mb-8">
            <li class="flex items-center">
              <i class="fas fa-check-circle text-green-500 text-xl mr-4"></i>
              <span>13+ Years of Experience</span>
            </li>
            <li class="flex items-center">
              <i class="fas fa-check-circle text-green-500 text-xl mr-4"></i>
              <span>Full-Stack Developer</span>
            </li>
            <li class="flex items-center">
              <i class="fas fa-check-circle text-green-500 text-xl mr-4"></i>
              <span>.NET Backend / API Developer</span>
            </li>
            <li class="flex items-center">
              <i class="fas fa-check-circle text-green-500 text-xl mr-4"></i>
              <span>Agile/Scrum Team Leadership</span>
            </li>
            <li class="flex items-center">
              <i class="fas fa-check-circle text-green-500 text-xl mr-4"></i>
              <span>Project Management</span>
            </li>
          </ul>
        </div>

        <!-- Right Section: Contact Info -->
        <div class="contact-column contact-card bg-gray-800 rounded-lg p-8 shadow-lg">
          <h3 class="text-2xl font-bold mb-4">Contact Information</h3>
          <ul class="space-y-4">
            <li class="flex items-center">
              <i class="fas fa-user text-green-500 text-xl mr-4"></i>
              <span>Full Name: Mark Anthony Mananquil</span>
            </li>
            <li class="flex items-center">
              <i class="fas fa-envelope text-green-500 text-xl mr-4"></i>
              <span>Email Address: markanthonymananquil@yahoo.com</span>
            </li>
            <li class="flex items-center">
              <i class="fas fa-phone text-green-500 text-xl mr-4"></i>
              <span>Phone No.: +63 923 8320 229</span>
            </li>
            <li class="flex items-center">
              <i class="fab fa-linkedin text-green-500 text-xl mr-4"></i>
              <span>
                LinkedIn:
                <a href="https://www.linkedin.com/in/mark-anthony-mananquil-psm%E2%84%A2-1-7721ba80/" target="_blank"
                  class="text-green-500 hover:underline">
                  Mark Anthony Mananquil
                </a>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "GetInTouchSection",
};
</script>

<style scoped>
.social-icon {
  display: inline-block;
  padding: 10px;
  color: white;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  transition: background-color 0.3s ease-in-out;
}

.social-icon:hover {
  background-color: #32CD32;
}

.contact-card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(74, 222, 128, 0.16);
  transition:
    border-color 350ms ease,
    box-shadow 450ms ease,
    transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
  overflow-wrap: anywhere;
}

.contact-card::after {
  position: absolute;
  top: -80px;
  right: -80px;
  width: 180px;
  height: 180px;
  pointer-events: none;
  content: "";
  background: rgba(34, 197, 94, 0.14);
  border-radius: 50%;
  filter: blur(30px);
  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

.contact-card:hover {
  --motion-rest-transform: translateY(-7px);
  border-color: rgba(74, 222, 128, 0.5);
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.35);
  transform: translateY(-7px);
}

.contact-card:hover::after {
  transform: translate(-25px, 25px) scale(1.2);
}

.contact-card li {
  transition:
    color 280ms ease,
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.contact-card li:hover {
  color: #dcfce7;
  transform: translateX(5px);
}

.contact-card li i {
  transition: transform 280ms ease;
}

.contact-card li:hover i {
  transform: scale(1.14);
}
</style>
