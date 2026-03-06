import { createApp, nextTick, onMounted } from 'vue'
import Toast from './index.vue'

const showToast = async (msg, options = { duration: 1500 }) => {
  const { duration } = options
  const div = document.createElement('div')
  const componentInstance = createApp(Toast, {
    show: true,
    msg,
    duration
  })

  componentInstance.mount(div)
  document.body.appendChild(div)
  
  await nextTick()
  console.log('[ componentInstance ] >', componentInstance)
  componentInstance._instance.exposed.hide()
  
  let timer = null
  clearTimeout(timer)
  timer = setTimeout(() => {
    componentInstance.unmount(div);
    document.body.removeChild(div);
  }, duration)
}

export default showToast
