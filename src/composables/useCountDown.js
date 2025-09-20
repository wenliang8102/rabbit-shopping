import dayjs from "dayjs";
import { ref,computed,onUnmounted } from 'vue'

export const useCountDown=()=>{
  const time=ref(0)
  let timer=null
  const formatTime=computed(()=>dayjs.unix(time.value).format('mm分ss秒'))
  const start=(currenttime)=>{
    time.value=currenttime
    timer=setInterval(()=>{
      time.value--
      if(formatTime.value<=0){
        clearInterval(timer)
      }
    },1000)
  }
  onUnmounted(()=>{
    timer && clearInterval(timer)
  })
  return {
    formatTime,
    start,
    onUnmounted
  }
}

