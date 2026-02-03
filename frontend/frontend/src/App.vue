<script setup lang="ts">
import { ref, onMounted } from 'vue'

// 检测是否为移动端
const isMobile = ref(true)

const checkDevice = () => {
  const userAgent = navigator.userAgent.toLowerCase()
  const mobileKeywords = ['android', 'iphone', 'ipad', 'ipod', 'mobile', 'phone']

  // 1. User-Agent 检测
  const isMobileUA = mobileKeywords.some(keyword => userAgent.includes(keyword))

  // 2. 屏幕宽度检测（小于768px视为移动端）
  const isMobileWidth = window.innerWidth < 768

  // 只要满足其中一个条件就视为移动端
  isMobile.value = isMobileUA || isMobileWidth
}

onMounted(() => {
  checkDevice()

  // 监听窗口大小变化
  window.addEventListener('resize', checkDevice)
})
</script>

<template>
  <!-- 移动端：显示正常内容 -->
  <div v-if="isMobile" class="app-wrapper">
    <router-view />
  </div>

  <!-- PC端：显示提示信息 -->
  <div v-else class="pc-tip">
      请在手机端浏览
  </div>
</template>

<style scoped>
.app-wrapper {
  /* 移动端正常显示 */
  max-width: 100%;
  margin: 0 auto;
  background: #fff;
  min-height: 100vh;
}

/* PC端提示页面 */
.pc-tip{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 200px;
}
/* 媒体查询：屏幕宽度小于768px时，确保移动端样式 */
@media (max-width: 767px) {
  .app-wrapper {
    max-width: 100%;
  }
}
</style>
