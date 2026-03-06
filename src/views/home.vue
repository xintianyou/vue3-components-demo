<script setup>
  import { reactive, ref } from 'vue'
  import { useRandom } from '../hooks/useRandom'

  const { data, error } = useRandom()
  
  console.log('xx', 123)
</script>

<template>
  <p>data：{{data}}</p>
  <p>error：{{error}}</p>
</template>

<style scoped>
  p {
    color: var(--color);
  }
</style>
