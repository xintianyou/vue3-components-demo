<template>
  <resizeAndDragable>111</resizeAndDragable>

  <div style="height: 500px; width: 500px; border: 1px solid red; position: relative;">
    <vue-draggable-resizable
      :w="100"
      :h="100"
      :parent="false"
      :draggable="true"
      :resizable="true"
    >
      <p>Hello! I'm a flexible component. You can drag me around and you can resize me.</p>
    </vue-draggable-resizable>
  </div>

  <draggable-resizable-vue
    v-model:x="element.x"
    v-model:y="element.y"
    v-model:h="element.height"
    v-model:w="element.width"
    v-model:active="element.isActive"
  />
  <Vue3DraggableResizable
    :initW="110"
    :initH="120"
    v-model:x="element1.x"
    v-model:y="element1.y"
    v-model:h="element1.height"
    v-model:w="element1.width"
    v-model:active="element1.isActive"
    :draggable="true"
    :resizable="true"
    @activated="print('activated')"
    @deactivated="print('deactivated')"
    @drag-start="print('drag-start')"
    @resize-start="print('resize-start')"
    @dragging="print('dragging')"
    @resizing="print('resizing')"
    @drag-end="print('drag-end')"
    @resize-end="print('resize-end')"
  >
    This is a test example
  </Vue3DraggableResizable>
</template>

<script setup>
  import { ref } from 'vue'
  import resizeAndDragable from '@/components/resizeAndDragable/index.vue'
  import VueDraggableResizable from 'vue-draggable-resizable'
  import Vue3DraggableResizable from 'vue3-draggable-resizable'
  import DraggableResizableVue from 'draggable-resizable-vue3'

  const element = ref({
    x: 20,
    y: 20,
    width: 200,
    height: 200,
    isActive: true,
  })
  const element1 = ref({
    x: 500,
    y: 500,
    width: 200,
    height: 200,
    isActive: true,
  })

  const print = (val) => {
    console.log(val)
  }
</script>

<style scoped>
  @import "vue-draggable-resizable/style.css";
  @import 'vue3-draggable-resizable/dist/Vue3DraggableResizable.css';
</style>