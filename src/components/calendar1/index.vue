<template>
  <div class="container">
    <div class="header">
      <div class="title">{{ nowYear }}年{{ nowMonth }}月</div>
      <div class="btns">
        <button @click="toPrevMonth"> &lt; </button>
        <button @click="toToday"> 今天 </button>
        <button @click="toNextMonth"> > </button>
      </div>
    </div>
    <div class="calendar">
      <div class="item" v-for="item in weeks" :key="item">{{ '周' + item }}</div>
      <div
        class="item" 
        v-for="item in firstDateDay" 
        :key="item"
      ></div>
      <div
        class="item" 
        :class="{today: realDate.year === nowYear && realDate.month === nowMonth && realDate.date === item}"
        v-for="item in days" 
        :key="item"
      >
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue'
  const weeks = ['日', '一', '二', '三', '四', '五', '六']

  const now = ref(new Date())
  // 本月1号是周几
  const firstDateDay = computed(() => {
    return new Date(now.value.getFullYear(), now.value.getMonth(), 1).getDay()
  })
  // 本月的总天数
  const days = computed(() => {
    return new Date(now.value.getFullYear(), now.value.getMonth() + 1, 0).getDate()
  })

  // 今天的年月日
  const realDate = {
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    date: new Date().getDate()
  }
  // 实时计算当前页面显示的年份
  const nowYear = computed(() => {
    return now.value.getFullYear()
  })
  // 实时计算当前页面显示的月份
  const nowMonth = computed(() => {
    return now.value.getMonth() + 1
  })

  const toPrevMonth = () => {
    now.value = new Date(now.value.getFullYear(), now.value.getMonth() - 1, 1)
  }
  const toNextMonth = () => {
    now.value = new Date(now.value.getFullYear(), now.value.getMonth() + 1, 1)
  }
  // 回到今天
  const toToday = () => {
    now.value = new Date()
  }
</script>

<style lang="scss">
  .container {
    width: 500px;
    .header {
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px;
      .title {
        font-size: 26px;
        font-weight: 600;
      }
      .btns {
        button {
          height: 26px;
          border-radius: 0;
          margin: 0 2px;
          cursor: pointer;
          border-width: 1px;
        }
      }
    }
    .calendar {
      display: flex;
      flex-wrap: wrap;
      .item {
        width: calc(100% / 7);
        height: 80px;
        text-align: center;
      }
      .today {
        color: blue;
        font-weight: 600;
      }
    }
  }
</style>