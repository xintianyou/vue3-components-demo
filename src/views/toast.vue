<template>
  <Toast ref="toastRef" v-model:show="isShow" msg="hello toast" :duration="2000"></Toast>
  <button @click="isShow = true">组件调用</button>
  <button @click="showToast('哈哈哈哈', { duration: 3000 })">api调用</button>
</template>

<script setup>
  import { onMounted, ref } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import Toast from '@/components/toast/index.vue'
  import showToast from '@/components/toast/index.js'

  const route = useRoute()
  console.log(route);
  const toastRef = ref(null)
  // console.log('[ toastRef ] >', toastRef)
  onMounted(() => {
    toastRef.value.show()
  })
  const isShow = ref(false)
</script>


