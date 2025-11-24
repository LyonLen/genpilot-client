<template>
  <el-container class="layout-container full-screen">
    <!-- 侧边栏和会话列表区域 -->
    <div class="sidebar-section">
      <!-- 导航侧边栏 -->
      <el-aside
        :width="isSidebarCollapse ? '64px' : '250px'"
        class="layout-aside"
        :class="{ 'sidebar-collapse': isSidebarCollapse }"
      >
        <Sidebar :collapsed="isSidebarCollapse" />
      </el-aside>
    </div>

    <!-- 主内容区域 -->
    <el-container class="main-container">
      <!-- 顶部导航栏 -->
      <el-header class="layout-header">
        <div class="header-left">
          <el-button type="text" @click="toggleSidebar" class="sidebar-toggle">
            <el-icon><Menu /></el-icon>
          </el-button>
          <div class="current-path">
            <span>{{ currentPageTitle }}</span>
          </div>
        </div>
        <div class="header-right">
          <!-- 会员信息 -->
          <div class="member-info">
            <span class="member-level">免费版</span>
            <el-button type="primary" size="small" class="upgrade-btn"
              >升级</el-button
            >
          </div>

          <!-- 中英文切换按钮 -->
          <div class="language-switch" @click="toggleLanguage">
            <div
              class="language-content"
              :class="{ en: currentLanguage === 'en' }"
            >
              <div class="switch-handle">
                {{ currentLanguage === "en" ? "EN" : "中" }}
              </div>
            </div>
          </div>

          <el-dropdown>
            <span class="user-avatar">
              <el-avatar :size="36" :src="userStore.user.baseInfo?.avatarUrl">
                <el-icon><UserFilled /></el-icon>
              </el-avatar>
              <div class="user-info">
                <span class="user-name">{{
                  userStore.user.baseInfo?.username
                }}</span>
                <span class="user-title">{{
                  userStore.user.baseInfo?.role === 0 ? "普通用户" : "游客"
                }}</span>
              </div>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>
                  <el-icon><UserFilled /></el-icon>
                  <span>个人中心</span>
                </el-dropdown-item>
                <el-dropdown-item @click="navigateTo('/settings')">
                  <el-icon><Setting /></el-icon>
                  <span>系统设置</span>
                </el-dropdown-item>
                <el-dropdown-item @click="navigateTo('/help')">
                  <el-icon><HelpFilled /></el-icon>
                  <span>帮助中心</span>
                </el-dropdown-item>
                <el-dropdown-item divided>
                  <el-icon><SwitchButton /></el-icon>
                  <span>退出登录</span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 页面内容区域 -->
      <el-main class="layout-main">
        <!-- 渲染路由视图 -->
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <keep-alive
              :include="['Dashboard', 'Users', 'Settings', 'Reports', 'Help']"
            >
              <component :is="Component" />
            </keep-alive>
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUserStore } from "../../stores/userStore";

import Sidebar from "./Sidebar.vue";
import {
  Menu,
  UserFilled,
  Setting,
  HelpFilled,
  SwitchButton,
} from "@element-plus/icons-vue";

// 获取用户store
const userStore = useUserStore();

// 路由跳转
const router = useRouter();
const navigateTo = (path: string) => {
  router.push(path);
};

// 获取当前路由
const route = useRoute();

// 侧边栏折叠状态
const isSidebarCollapse = ref(false);

// 根据路由获取当前页面标题
const currentPageTitle = computed(() => {
  return (route.meta.title as string) || "GenPilot";
});

// 切换侧边栏折叠状态
const toggleSidebar = () => {
  isSidebarCollapse.value = !isSidebarCollapse.value;
  // 可以保存状态到本地存储，实现记住用户偏好
  localStorage.setItem("sidebarCollapse", String(isSidebarCollapse.value));
};

// 当前语言状态
const currentLanguage = ref(localStorage.getItem("appLanguage") || "zh");

// 切换语言
const toggleLanguage = () => {
  const newLang = currentLanguage.value === "zh" ? "en" : "zh";
  currentLanguage.value = newLang;
  localStorage.setItem("appLanguage", newLang);
  // 这里可以触发实际的语言切换逻辑
  console.log(`切换到${newLang === "zh" ? "中文" : "英文"}`);
};

// 监听窗口大小变化，在小屏幕自动折叠侧边栏
const handleResize = () => {
  if (window.innerWidth < 768 && !isSidebarCollapse.value) {
    isSidebarCollapse.value = true;
  } else if (window.innerWidth >= 768 && isSidebarCollapse.value) {
    // 可以根据用户偏好决定是否在大屏幕自动展开
  }
};

// 生命周期钩子
onMounted(() => {
  // 从本地存储读取侧边栏状态
  const savedCollapse = localStorage.getItem("sidebarCollapse");
  if (savedCollapse !== null) {
    isSidebarCollapse.value = savedCollapse === "true";
  }

  // 监听窗口大小变化
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  // 移除事件监听器
  window.removeEventListener("resize", handleResize);
});
</script>

<style scoped>
/* 全屏布局 */
.full-screen {
  width: 100%;
  height: 100vh;
  margin: 0;
  padding: 0;
}

.layout-container {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: row;
  margin: 0;
  padding: 0;
}

/* 侧边栏区域容器 */
.sidebar-section {
  display: flex;
  height: 100%;
  flex-shrink: 0;
}

/* 导航侧边栏样式 */
.layout-aside {
  background-color: #2a3042;
  border-right: 1px solid #ebeef5;
  overflow-y: auto;
  transition: width 0.3s ease;
  height: 100%;
  flex-shrink: 0;
}

.layout-aside.sidebar-collapse {
  width: 64px !important;
}

/* 会话列表侧边栏样式 */
.session-aside {
  background-color: #2a3042;
  border-right: 1px solid #ebeef5;
  overflow-y: auto;
  transition: width 0.3s ease;
  height: 100%;
  flex-shrink: 0;
}

.session-aside.session-collapse {
  width: 64px !important;
}

/* 主容器样式 */
.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  margin: 0;
}

/* 顶部导航栏样式 */
.layout-header {
  height: 60px;
  background-color: #ffffff;
  border-bottom: 1px solid #ebeef5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 100;
  margin: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.sidebar-toggle {
  font-size: 20px;
  color: #606266;
  padding: 8px;
  transition: color 0.3s;
}

.current-path {
  font-size: 16px;
  font-weight: 500;
  color: #2a3042;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* 会员信息样式 */
.member-info {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: #d4d442;
  border-radius: 2px;
}

.member-level {
  font-size: 14px;
  color: #000000;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 4px;
  margin-left: 4px;
}

.upgrade-btn {
  font-size: 12px;
  padding: 4px 8px;
  color: #000000;
  background-color: #989804;
  border-color: #c6c605;
  margin-right: 8px;
}

/* 语言切换按钮样式 */
.language-switch {
  cursor: pointer;
  user-select: none;
}

.language-content {
  position: relative;
  width: 60px;
  height: 28px;
  background-color: #d8d8d8;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
  transition: background-color 0.3s ease;
}

.language-content.en {
  background-color: #d8d8d8;
}

.zh-text,
.en-text {
  position: absolute;
  color: white;
  font-size: 12px;
  font-weight: 500;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.zh-text {
  left: 8px;
  opacity: 1;
  transform: translateX(0);
}

.en-text {
  right: 8px;
  opacity: 0;
  transform: translateX(10px);
}

.language-content.en .zh-text {
  opacity: 0;
  transform: translateX(-10px);
}

.language-content.en .en-text {
  opacity: 1;
  transform: translateX(0);
}

.switch-handle {
  position: absolute;
  width: 22px;
  height: 22px;
  background-color: rgb(21, 126, 212);
  border-radius: 50%;
  left: 3px;
  transition: transform 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  text-align: center;
  color: #ffffff;
}

.language-content.en .switch-handle {
  transform: translateX(32px);
}

/* 用户信息样式 */
.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.user-title {
  font-size: 12px;
  color: #909399;
}

.user-avatar {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.user-avatar:hover {
  background-color: #f5f7fa;
}

.user-name {
  font-size: 14px;
  color: #2a3042;
  margin-right: 4px;
}

/* 主内容区域样式 */
.layout-main {
  flex: 1;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
  margin: 0;
  min-height: 0; /* 确保flex子元素正确收缩 */
}

/* 页面内容样式 */
.page-content {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.08);
}

/* 过渡动画样式 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 响应式布局 */
@media (max-width: 1024px) {
  /* 在中等屏幕上，会话列表默认折叠 */
  .session-aside {
    width: 64px !important;
  }
}

@media (max-width: 768px) {
  .sidebar-section {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 1000;
    height: 100%;
    display: flex;
    background-color: #2a3042;
  }

  .layout-aside,
  .session-aside {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar-section:not(.sidebar-collapse) .layout-aside {
    transform: translateX(0);
  }

  .sidebar-section:not(.sidebar-collapse) .session-aside {
    transform: translateX(0);
  }

  .main-container {
    width: 100%;
  }

  .user-name {
    display: none;
  }
}

@media (max-width: 480px) {
  .layout-main {
    padding: 10px;
  }

  .current-path {
    font-size: 14px;
  }
}
</style>
