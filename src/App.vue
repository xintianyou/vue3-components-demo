<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { routes } from './router'
</script>

<template>
  <header>
    VUE3组件
  </header>
  <section>
    <aside>
      <ul>
        <RouterLink v-for="menu in routes" :key="menu.path" :to="menu.path">
          <li>{{menu.name}}</li>
        </RouterLink>
      </ul>
    </aside>
    <main>
      <RouterView />
    </main>
  </section>
</template>

<style scoped>
header {
  height: 80px;
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: #ddd;
}
section {
  display: flex;
  background-color: #f1f1f1;
}
aside {
  width: 200px;
  padding: 20px;
  box-sizing: border-box;
  height: calc(100vh - 80px);
  background-color: #ccc;
}
main {
  padding: 20px;
  width: calc(100vw - 200px);
}
</style>
