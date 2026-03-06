<template>
  <div>
    <tree :data="data" @node-click="nodeClick"></tree>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import tree from '@/components/tree/index.vue'
  import showToast from '@/components/toast/index.js'
  const data = ref([
    {
      id: 1,
      name: '1',
      children: [
        { id: 2, name: '1-1' },
        { id: 3, name: '1-2' }
      ]
    },
    {
      id: 4,
      name: '2',
      children: [
        { id: 5, name: '2-1' },
        { id: 6, name: '2-2' }
      ]
    }
  ])
  const nodeClick = (node) => {
    console.log('[ node ] >', node)
    showToast(node.name)
  }
</script>

<style scoped>

</style>