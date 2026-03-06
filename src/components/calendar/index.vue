<template>
  <div class="calendar-container">
    <div class="header">
      <div class="title">{{ nowYear }}年{{ nowMonth }}月</div>
      <div class="btns">
        <button @click="toPrevMonth"> &lt; </button>
        <button @click="toToday"> 今天 </button>
        <button @click="toNextMonth"> > </button>
      </div>
    </div>
    <div class="body">
      <div class="item week" v-for="item in weeks" :key="item">{{ '周' + item }}</div>
      <div
        class="item empty" 
        v-for="item in getPreviousNumbers(lastMonthDays, firstDateDay)" 
        :key="item" 
        :style="{height: rowHeight + 'px'}"
        @click="handleClickDate('prev')"
      >
        <div class="solar">{{ item }}</div>
        <div class="lunar" v-if="isShowLunar">{{ solar2lunar(getPrevMonth(), item) }}</div>
      </div>
      <div 
        class="item"
        :class="{today: realDate.year === nowYear && realDate.month === nowMonth && realDate.date === item}"
        v-for="item in days"
        :key="item"
        :style="{height: rowHeight + 'px'}"
        @click="chooseDate(item)"
      >
        <div class="solar">{{ item }}</div>
        <div class="lunar" v-if="isShowLunar">{{ solar2lunar(now, item) }}</div>
      </div>
      <div
        class="item empty" 
        v-for="item in (totalDays - firstDateDay - days)" 
        :key="item" 
        :style="{height: rowHeight + 'px'}"
        @click="handleClickDate('next')"
      >
        <div class="solar">{{ item }}</div>
        <div class="lunar" v-if="isShowLunar">{{ solar2lunar(getNextMonth(), item) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { computed, ref } from 'vue'
  import canendar from './calendar.js'
  /**
   * 实现日历组件要知道的几个问题：
   * 1. 现在的年份
   * 2. 现在的月份
   * 3. 今日是几号
   * 4. 本月共有多少天
   * 5. 本月1号是周几
   */
  console.log('[ 现在的年份 ] >', new Date().getFullYear())
  console.log('[ 现在的月份 ] >', new Date().getMonth() + 1)
  console.log('[ 现在是几号 ] >', new Date().getDate())
  console.log('[ 本月共多少天 ] >', new Date(2024, 5, 0).getDate())
  console.log('[ 本月1号是周几 ] >', new Date(2024, 4, 1).getDay())

  
  const props = defineProps({
    isShowLunar: {
      type: Boolean,
      default: true
    },
    rowHeight: {
      type: Number,
      default: 80
    }
  })

  const totalDays = 42 // 页面上永远显示6行7列，42天
  const weeks = ['日', '一', '二', '三', '四', '五', '六']
  const now = ref(new Date())
  // 上个月的总天数
  const lastMonthDays = computed(() => {
    return new Date(now.value.getFullYear(), now.value.getMonth(), 0).getDate()
  })
  // 本月1号是周几
  const firstDateDay = computed(() => {
    return new Date(now.value.getFullYear(), now.value.getMonth(), 1).getDay()
  })
  // 本月的总天数
  const days = computed(() => {
    return new Date(now.value.getFullYear(), now.value.getMonth() + 1, 0).getDate()
  })
  // 实时计算当前页面显示的年份
  const nowYear = computed(() => {
    return now.value.getFullYear()
  })
  // 实时计算当前页面显示的月份
  const nowMonth = computed(() => {
    return now.value.getMonth() + 1
  })

  /**
   * 切换月份，只需要改变new Date()的第二个参数。
   * 月份-1，切换到上个月，如果当前是1月，month就是0，再减1，就是-1，此时年份也会自动减1，自动会变成上一年的12月，month就是11了。
   * new Date()的第三个参数传1，是因为每个月总天数不一样，如果传当前日期，当今天是某个月的31号时，切换到上个月或下个月，还是31号，就不对了(七八月份除外)。
   * 而我们这里只需要切换月份拿到切换后的年和月，不关心几号，所以传1就好了，毕竟每个月都有1号。
   */

  // 获取上个月的Date对象 
  const getPrevMonth = () => {
    return new Date(now.value.getFullYear(), now.value.getMonth() - 1, 1)
  }
  const toPrevMonth = () => {
    now.value = getPrevMonth()
  }
  // 获取下个月的Date对象
  const getNextMonth = () => {
    return new Date(now.value.getFullYear(), now.value.getMonth() + 1, 1)
  }
  const toNextMonth = () => {
    now.value = getNextMonth()
  }
  /**
   * 回到今天就直接赋值为今天
   */
  const toToday = () => {
    now.value = new Date()
  }

  const emit = defineEmits(['choose'])
  // 点击日期
  const handleClickDate = (type) => {
    switch (type) {
      case 'prev':
        toPrevMonth()
        break;
      case 'next':
        toNextMonth()
        break;
    }
  }
  // 选择日期
  const chooseDate = (date) => {
    emit('choose', now.value.getFullYear() + '-' + (now.value.getMonth() + 1) + '-' + date)
  }

  /**
   * 记录真实的今天的日期，一天变一次
   */
  const realDate = {
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    date: new Date().getDate()
  }
  /**
   * 计算农历
   * now：Date对象
   * date：几号
   */
  const solar2lunar = (now, date) => {
    const y = now.getFullYear()
    const m = now.getMonth() + 1
    const d = date
    const lunar = canendar.solar2lunar(y, m, d)
    if (lunar === -1) {
      return ''
    }

    return lunar.IDayCn === '初一' ? lunar.IMonthCn + lunar.IDayCn : lunar.IDayCn
  }

  /**
   * 通过这两个参数，计算上个月在本月日历开头显示的剩余几个日期
   * base：上个月的天数
   * range：这个月1号是周几
   */
  const getPreviousNumbers = (base, range) => {
    let numbers = [];
    for (let i = range - 1; i >= 0; i--) {
      numbers.push(base - i);
    }
    return numbers;
  }
  
</script>

<style lang="scss" scoped>
  .calendar-container {
    width: 600px;
    border: 1px solid #ddd;
    /*禁止选中文字*/
    -moz-user-select: none; /*火狐*/
    -webkit-user-select: none; /*webkit浏览器*/
    -ms-user-select: none; /*IE10*/
    -khtml-user-select: none; /*早期浏览器*/
    user-select: none;
    .header {
      display: flex;
      justify-content: space-between;
      padding: 20px;
      // padding-bottom: 0;
      align-items: center;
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
    .body {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      .item {
        width: calc(100% / 7);
        height: 80px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border-top: 1px solid #ddd;
        border-right: 1px solid #ddd;
        color: #333;
        &:nth-child(7n) {
          border-right: none;
        }
        .solar {
          font-size: 20px;
          line-height: 20px;
        }
        .lunar {
          font-size: 14px;
        }
      }
      .week {
        height: 40px;
      }
      .today {
        // background-color: #ccc;
        color: blue;
        font-weight: 600;
      }
      .active {
        background-color: rgba(0, 0, 255, .5);
        color: blue;
      }
      .empty {
        color: #999;
      }
    }
  }
</style>
