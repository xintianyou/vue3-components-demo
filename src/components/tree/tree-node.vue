<template>
  <div class="node-name" @click.stop="nodeClick(node)">
    {{node.name}}
  </div>
  <div class="children" v-if="node.children && node.children.length">
    <tree-node v-for="item in node.children" :key="item.id" :node="item" @node-click="nodeClick"></tree-node>
  </div>
</template>

<script setup>
  defineOptions({
    name: 'tree-node'
  })
  const props = defineProps({
    node: Object
  })

  const emit = defineEmits(['node-click'])
  const nodeClick = (node) => {
    emit('node-click', node)
  }
</script>

<style scoped>
  .node-name {
    cursor: pointer;
  }
  .children {
    padding-left: 20px;
  }
</style>