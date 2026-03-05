<template>
  <div>
    <HeroSection />
    <AboutSection />
    <TotalTransaction />
    <WhyUs />
    <Services />
  </div>
</template>

<script>
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import TotalTransaction from '@/components/TotalTransaction.vue'
import WhyUs from '@/components/WhyUs.vue'
import Services from '@/components/Services.vue'
export default {
  components: {
    HeroSection,
    AboutSection,
    TotalTransaction,
    WhyUs,
    Services,
  },
}
</script>

<style scoped></style>
