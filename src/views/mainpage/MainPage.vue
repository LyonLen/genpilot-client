<template>
  <div class="mainpage-container">
    <transition name="fade" mode="out-in">
      <h2 class="page-title">学术搜索</h2>
    </transition>
    
    <transition name="zoom" mode="out-in">
      <el-card shadow="hover" class="search-card">
        <div class="search-container">
          <div class="search-header">
            <h3>专业学术信息检索</h3>
            <p>深入检索管理学术知识资源，助力您的研究探索和学术创新发展</p>
          </div>
          <div class="search-input-wrapper">
            <el-input
              v-model="searchQuery"
              placeholder="请输入搜索关键词"
              prefix-icon="el-icon-search"
              class="search-input"
              @keyup.enter="handleSearch"
            >
              <template #append>
                <el-button type="primary" @click="handleSearch">搜索</el-button>
              </template>
            </el-input>
          </div>
          <div class="search-tags">
            <el-tag 
              effect="plain" 
              @click="() => handleSearch(tag)" 
              v-for="tag in popularTags" 
              :key="tag"
              class="tag-item"
            >{{ tag }}</el-tag>
          </div>
        </div>
      </el-card>
    </transition>
    
    <div class="main-content">
      <div class="content-left">
        <transition name="slide-right" mode="out-in" :delay="200">
          <keep-alive>
            <el-card v-if="mainContentVisible" shadow="hover" class="article-card">
              <component :is="ArticlesList" />
            </el-card>
          </keep-alive>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import ArticlesList from '../../components/mainpage/ArticlesList.vue'

const mainContentVisible = ref(true)
const isMobile = ref(false)
const visibleItems = ref(5)

const handleResize = () => {
  isMobile.value = window.innerWidth < 768
  visibleItems.value = isMobile.value ? 3 : 5
}

const preloadResources = () => {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => {
      const criticalImages = ['/assets/logo.png']
      criticalImages.forEach(src => {
        const img = new Image()
        img.src = src
      })
    })
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize, { passive: true })
  
  preloadResources()
  
  mainContentVisible.value = true
  
  if (typeof window !== 'undefined' && window.performance) {
    const perfEntries = performance.getEntriesByType('navigation')
    if (perfEntries.length > 0) {
      const navEntry = perfEntries[0] as PerformanceNavigationTiming
      console.log('页面加载性能指标:')
      console.log('DOM 内容加载完成:', navEntry.domContentLoadedEventEnd - navEntry.startTime, 'ms')
      console.log('页面完全加载:', navEntry.loadEventEnd - navEntry.startTime, 'ms')
    }
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})

const searchQuery = ref('')
const popularTags = ['perovskite', 'silicon tandem cells', 'machine learning', 'carbon nanotubes', 'quantum computing']

let searchTimer: number | null = null
const handleSearch = (tag?: string) => {
  if (tag) {
    searchQuery.value = tag
  }
  
  if (!searchQuery.value.trim()) return
  
  if (searchTimer) {
    clearTimeout(searchTimer)
  }
  
  searchTimer = window.setTimeout(() => {
    console.log('搜索关键词:', searchQuery.value)
  }, 300)
}
</script>

<style scoped>
.mainpage-container {
  padding: 20px;
  animation: pageLoad 0.6s ease-out;
  width: 100%;
  max-width: none;
  box-sizing: border-box;
}

.page-title {
  margin: 0 0 20px 0;
  font-size: clamp(24px, 4vw, 32px);
  font-weight: 600;
  color: #2a3042;
  text-align: center;
}

.search-card {
  margin-bottom: 24px;
  transition: box-shadow 0.3s ease;
}

.search-card:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.search-container {
  padding: 20px;
  text-align: center;
}

.search-header {
  margin-bottom: 20px;
}

.search-header h3 {
  margin: 0 0 8px 0;
  font-size: clamp(18px, 3vw, 22px);
  font-weight: 500;
  color: #2a3042;
}

.search-header p {
  margin: 0;
  color: #606266;
  font-size: clamp(14px, 1.5vw, 16px);
  max-width: 800px;
  margin: 0 auto;
}

.search-input-wrapper {
  margin-bottom: 16px;
}

.search-input {
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
  transition: width 0.3s ease;
}

.search-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.tag-item {
  transition: all 0.3s ease;
  cursor: pointer;
}

.tag-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.mainpage-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card-item {
  transition: all 0.3s ease;
}

.stat-card-item:hover {
  transform: translateY(-4px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.zoom-enter-active,
.zoom-leave-active {
  transition: transform 0.4s ease, opacity 0.4s ease;
}

.zoom-enter-from,
.zoom-leave-to {
  transform: scale(0.95);
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-up-enter-from {
  transform: translateY(20px);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-right-enter-from {
  transform: translateX(-30px);
  opacity: 0;
}

.slide-right-leave-to {
  transform: translateX(30px);
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-left-enter-from {
  transform: translateX(30px);
  opacity: 0;
}

.slide-left-leave-to {
  transform: translateX(-30px);
  opacity: 0;
}

@keyframes pageLoad {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.main-content {
  display: flex;
  width: 100%;
  transition: all 0.3s ease;
}

.content-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: none;
}

.trend-card,
.trend-section {
  height: 300px;
  transition: height 0.3s ease;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.period-select {
  width: 120px;
}

.article-card {
  flex: 1;
  transition: all 0.3s ease;
}

.article-card:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.content-right {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

@media (max-width: 1200px) {
  .mainpage-cards {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }
  
  .trend-card,
  .trend-section {
    height: 280px;
  }
}

@media (max-width: 992px) {
  .mainpage-container {
    padding: 16px;
  }
  
  .content-right {
    order: -1;
  }
  
  .search-input {
    width: 90%;
  }
  
  .mainpage-cards {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  
  .trend-card,
  .trend-section {
    height: 300px;
  }
}

@media (max-width: 768px) {
  .mainpage-container {
    padding: 12px 8px;
  }
  
  .page-title {
    margin-bottom: 16px;
  }
  
  .search-card {
    margin-bottom: 16px;
  }
  
  .search-container {
    padding: 16px 12px;
  }
  
  .search-header {
    margin-bottom: 16px;
  }
  
  .search-input {
    width: 100%;
  }
  
  .mainpage-cards {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-bottom: 16px;
  }
  
  .main-content {
    gap: 16px;
  }
  
  .trend-card,
  .trend-section {
    height: 250px;
  }
}

@media (max-width: 480px) {
  .mainpage-container {
    padding: 8px 6px;
  }
  
  .search-tags {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 8px;
    gap: 6px;
  }
  
  .search-tags::-webkit-scrollbar {
    height: 4px;
  }
  
  .search-tags::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
  
  .search-tags::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 2px;
  }
  
  .search-tags::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
  
  .trend-card,
  .trend-section {
    height: 220px;
  }
}

.el-card {
  transition: all 0.3s ease;
}

.el-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
  100% {
    opacity: 1;
  }
}

.loading {
  animation: pulse 1.5s ease-in-out infinite;
}

.text-center {
  text-align: center;
}

.mb-0 {
  margin-bottom: 0;
}

.mb-2 {
  margin-bottom: 8px;
}

.mb-4 {
  margin-bottom: 16px;
}

.mt-0 {
  margin-top: 0;
}

.mt-2 {
  margin-top: 8px;
}

.mt-4 {
  margin-top: 16px;
}

.topic-stats .trend.down {
  color: #f56c6c;
}

@media (max-width: 1200px) {
  .main-content {
    grid-template-columns: 1fr;
  }
  
  .search-input {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .mainpage-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .quick-access-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .quick-access-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
  
  .quick-access-label {
    font-size: 11px;
  }
}

@media (max-width: 480px) {
  .mainpage-cards {
    grid-template-columns: 1fr;
  }
  
  .quick-access-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>