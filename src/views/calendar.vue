<template>
  <calendar @choose="choose"></calendar>
  <!-- <calendar1></calendar1> -->
</template>

<script setup>
  import calendar from '@/components/calendar/index.vue'
  // import calendar1 from '@/components/calendar1/index.vue'
  const choose = (date) => {
    console.log('[ date ] >', date)
  }
</script>