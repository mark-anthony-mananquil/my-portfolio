<template>
  <div>
    <NavBar />
    <HeroSection />
    <AboutMeSection />
    <ServicesSection />
    <ResumeSection />
    <SkillsSection />
    <ProjectsSection />
    <GetInTouchSection />
  </div>
</template>

<script>
import NavBar from "../components/NavBar.vue";
import HeroSection from "../components/HeroSection.vue";
import AboutMeSection from "../components/AboutMeSection.vue";
import ServicesSection from "../components/ServicesSection.vue";
import ResumeSection from "../components/ResumeSection.vue";
import SkillsSection from "../components/SkillsSection.vue";
import ProjectsSection from "../components/ProjectsSection.vue";
import GetInTouchSection from "../components/GetInTouchSection.vue";
export default {
  components: {
    NavBar,
    HeroSection,
    AboutMeSection,
    ServicesSection,
    ResumeSection,
    SkillsSection,
    ProjectsSection,
    GetInTouchSection,
  },
};
</script>
