<template>
  <div class="node" v-for="node in data" :key="node.id">
    <tree-node :node="node" @node-click="nodeClick"></tree-node>
  </div>
</template>

<script setup>
  import treeNode from './tree-node.vue'
  const props = defineProps({
    data: {
      type: Array,
      default: () => []
    }
  })
  const emit = defineEmits(['node-click'])
  const nodeClick = (node) => {
    emit('node-click', node)
  }
</script>

<style scoped>
  
</style>