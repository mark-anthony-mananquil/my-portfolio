<template>
  <section class="section-padding bg-black text-white py-12 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div v-reveal class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          My <span class="text-green-500">Talent</span>
        </h2>
        <p class="text-gray-400 text-lg">
          Professional <span class="text-green-500">Skills</span>
        </p>
      </div>

      <!-- Skills Grid -->
      <div
        v-reveal="{ children: '.skill-card', stagger: 38, maxDelay: 520 }"
        class="grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        <!-- Skill Card -->
        <div v-for="(skill, index) in skills" :key="index" class="skill-card bg-gray-900 rounded-lg p-6 text-center">
          <i :class="`${skill.icon} text-4xl text-green-500 mb-4`"></i>
          <h3 class="text-xl font-semibold">{{ skill.name }}</h3>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "SkillsSection",
  data() {
    return {
      skills: [
        { name: "C#/.NET/.NET Core", icon: "fas fa-code" },
        { name: "Vue", icon: "fab fa-vuejs" },
        { name: "Angular", icon: "fab fa-angular" },
        { name: "ASP.NET / ASP.NET MVC", icon: "fas fa-code" },
        { name: "React", icon: "fab fa-react" },
        { name: "Javascript", icon: "fab fa-js-square" },
        { name: "Typescript", icon: "fab fa-js" },
        { name: "Scrum", icon: "fas fa-tasks" },
        { name: "Agile", icon: "fas fa-tasks" },
        { name: "Kanban", icon: "fas fa-tasks" },
        { name: "JIRA", icon: "fab fa-jira" },
        { name: "TFS / Azure DevOps", icon: "fab fa-microsoft" },
        { name: "GitLab", icon: "fab fa-gitlab" },
        { name: "GitHub", icon: "fab fa-github" },
        { name: "Bitbucket", icon: "fab fa-bitbucket" },
        { name: "Jenkins", icon: "fas fa-tools" },
        { name: "TeamCity", icon: "fas fa-tools" },
        { name: "SonarQube", icon: "fas fa-tools" },
        { name: "Swagger", icon: "fas fa-book" },
        { name: "NUnit", icon: "fas fa-cube" },
        { name: "Entity Framework Core", icon: "fas fa-database" },
        { name: "Entity Framework", icon: "fas fa-database" },
        { name: "SQL Server", icon: "fas fa-database" },
        { name: "Azure", icon: "fab fa-microsoft" },
        { name: "Docker", icon: "fab fa-docker" },
        { name: "Git", icon: "fab fa-git-alt" },
        { name: "PHP", icon: "fab fa-php" },
        { name: "Figma", icon: "fab fa-figma" },
        { name: "Node.js", icon: "fab fa-node-js" },
        { name: "MongoDB", icon: "fas fa-database" },
        { name: "MySQL", icon: "fas fa-database" },
        { name: "HTML5", icon: "fab fa-html5" },
        { name: "CSS3", icon: "fab fa-css3-alt" },
        { name: "Tailwind CSS", icon: "fas fa-wind" },
        { name: "Bootstrap", icon: "fab fa-bootstrap" },
        { name: "VB.NET / VB", icon: "fas fa-code" },
        { name: "jQuery", icon: "fas fa-code" },
        { name: "C/C++", icon: "fas fa-code" },
        { name: "Ngrok", icon: "fa-network-wired" },
        { name: "Postman", icon: "fas fa-vial" },
      ],
    };
  },
};
</script>

<style scoped>
.skill-card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.04);
  transition:
    transform 380ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 320ms ease,
    background-color 320ms ease;
}

.skill-card::after {
  position: absolute;
  inset: auto -30% -80% auto;
  width: 110px;
  height: 110px;
  content: "";
  background: rgba(34, 197, 94, 0.16);
  border-radius: 50%;
  filter: blur(20px);
  transition:
    transform 450ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 350ms ease;
}

.skill-card:hover {
  --motion-rest-transform: translateY(-7px) scale(1.025);
  z-index: 1;
  background: #111827;
  border-color: rgba(74, 222, 128, 0.45);
  transform: translateY(-7px) scale(1.025);
}

.skill-card:hover::after {
  opacity: 1;
  transform: translate(-22px, -22px) scale(1.35);
}

.skill-card i {
  position: relative;
  z-index: 1;
  transition:
    transform 380ms cubic-bezier(0.22, 1, 0.36, 1),
    text-shadow 300ms ease;
}

.skill-card:hover i {
  text-shadow: 0 0 24px rgba(74, 222, 128, 0.7);
  transform: translateY(-3px) scale(1.13);
}
</style>
