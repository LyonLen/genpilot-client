<template>
  <div class="sidebar-container" :class="{ 'sidebar-collapsed': collapsed }">
    <!-- 系统Logo -->
    <div class="sidebar-logo">
      <h2 v-if="!collapsed">
          <el-icon><Document /></el-icon>
          Genpilot
      </h2>
      <div v-else class="logo-icon">
        <el-icon><Document /></el-icon>
      </div>
    </div>
    
    <!-- 功能菜单 -->
    <div class="function-section">
      <div class="custom-menu">
        <router-link to="/mainpage" class="menu-item" :class="{ 'active': activeMenu === '/mainpage' }">
          <div class="menu-content">
            <div class="menu-title">
              <el-icon><Search /></el-icon>
              <span v-if="!collapsed">学术搜索</span>
            </div>
          </div>
        </router-link>
        <div class="menu-item">
          <div class="menu-content">
            <div class="menu-title">
              <el-icon><Document /></el-icon>
              <span v-if="!collapsed">智能阅读</span>
            </div>
          </div>
        </div>
        <div class="menu-item">
          <div class="menu-content">
            <div class="menu-title">
              <el-icon><Check /></el-icon>
              <span v-if="!collapsed">智能评审</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 知识库 -->
    <div class="function-section">
      <div class="function-header">知识库</div>
      <div class="custom-menu">
        <div class="menu-item">
          <div class="menu-content">
            <div class="menu-title">
              <el-icon><Collection /></el-icon>
              <span v-if="!collapsed">我的文献</span>
            </div>
          </div>
        </div>
        <div class="menu-item">
          <div class="menu-content">
            <div class="menu-title">
              <el-icon><EditPen /></el-icon>
              <span v-if="!collapsed">我的创作</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 会话列表 -->
    <div class="session-section">
      <div class="function-header">历史会话</div>
      <!-- 会话列表内容 -->
      <div class="session-list">
        <!-- 添加新会话按钮 -->
        <div class="add-session-btn" @click="addNewSession">
          <el-icon><Plus /></el-icon>
          <span v-if="!collapsed">新建会话</span>
        </div>
        
        <!-- 会话列表项 -->
        <div 
          v-for="session in sessions" 
          :key="session.id"
          class="session-item"
          :class="{ 'active': activeSessionId === session.id }"
          @click="selectSession(session.id)"
        >
          <div class="session-content">
            <div class="session-title" :title="session.title">
              <el-icon><ChatLineRound /></el-icon>
              <span v-if="!collapsed">{{ session.title }}</span>
            </div>
            <div class="session-meta">
              <span v-if="!collapsed">{{ formatTime(new Date(session.createdAt).getTime()) }}</span>
            </div>
          </div>
          <div class="session-actions">
            <el-tooltip effect="dark" content="删除会话" placement="right">
              <el-icon 
                class="delete-icon" 
                @click.stop="deleteSession(session.id)"
              >
                <Delete /></el-icon>
            </el-tooltip>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChatLineRound, Plus, Delete, Search, Document, Check, Collection, EditPen } from '@element-plus/icons-vue';
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { sessionService, type Session } from '../../api';

defineProps<{
  collapsed: boolean
}>()

// 获取当前路由
const route = useRoute()

// 计算当前激活的菜单项
const activeMenu = computed(() => {
  const path = route.path
  return path || '/mainpage'
})

// 使用API定义的Session类型

// 会话数据状态
const sessions = ref<Session[]>([]);
const activeSessionId = ref<string>('');

// 不再需要本地生成ID，由API服务提供

// 格式化时间
const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// 添加新会话
const addNewSession = async () => {
  try {
    // 调用API服务创建新会话
    const newSession = await sessionService.createSession({
      title: `新会话 ${sessions.value.length + 1}`
    });
    
    sessions.value.unshift(newSession);
    activeSessionId.value = newSession.id;
    
    console.log('新增会话:', newSession);
  } catch (error) {
    console.error('创建会话失败:', error);
    // 处理错误情况
  }
};

// 选择会话
const selectSession = (id: string) => {
  activeSessionId.value = id;
  const session = sessions.value.find((s: Session) => s.id === id);
  if (session) {
    console.log('选择会话:', session);
  }
};

// 删除会话
const deleteSession = async (id: string) => {
  try {
    // 调用API服务删除会话
    await sessionService.deleteSession(id);
    
    const index = sessions.value.findIndex((s: Session) => s.id === id);
    if (index !== -1) {
      sessions.value.splice(index, 1);
      
      // 如果删除的是当前活跃会话，则激活第一个会话
      if (activeSessionId.value === id) {
        if (sessions.value && sessions.value.length > 0 && sessions.value[0]) {
          activeSessionId.value = sessions.value[0].id;
        } else {
          activeSessionId.value = '';
        }
      }
      
      console.log('删除会话:', id);
    }
  } catch (error) {
    console.error('删除会话失败:', error);
    // 处理错误情况
  }
};

// 从API获取会话列表
const fetchSessions = async () => {
  try {
    // 调用API服务获取会话列表
    const sessionList = await sessionService.getSessions();
    sessions.value = sessionList;
    
    // 设置第一个会话为活跃会话
    if (sessionList && sessionList.length > 0 && sessionList[0]) {
      activeSessionId.value = sessionList[0].id;
    }
  } catch (error) {
    console.error('获取会话列表失败:', error);
    // 处理错误情况，可以使用默认数据
    console.log('使用默认会话数据');
    
    // 使用默认会话数据作为回退
      const defaultSessions: Session[] = [
        {
          id: 'default-1',
          title: '项目规划讨论',
          createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          messageCount: 0
        },
        {
          id: 'default-2', 
          title: 'Vue3性能优化',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          messageCount: 0
        },
        {
          id: 'default-3',
          title: 'TypeScript类型定义',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
          updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
          messageCount: 0
        }
      ];
    
    sessions.value = defaultSessions;
    if (defaultSessions && defaultSessions.length > 0 && defaultSessions[0]) {
      activeSessionId.value = defaultSessions[0].id;
    }
  }
};

// 组件挂载时从API获取会话数据
onMounted(() => {
  fetchSessions();
});
</script>

<style scoped>
.sidebar-container {
  height: 100%;
  background: linear-gradient(180deg, #1890ff 0%, #1677ff 100%);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  color: white;
}

/* 折叠状态样式 */
.sidebar-container.sidebar-collapsed {
  width: 64px;
}

/* Logo样式 */
.sidebar-logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  transition: all 0.3s ease;
  background-color: #096dd9;
}

.sidebar-logo h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-icon {
  font-size: 18px;
  color: #ffffff;
}

/* 导航菜单样式 */
.custom-menu {
  width: 100%;
  padding: 5px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  position: relative;
}

.menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.menu-item.active {
  background-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  font-weight: 500;
}

.menu-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 20px;
  background-color: #ffffff;
  border-radius: 0 2px 2px 0;
}

.menu-content {
  flex: 1;
  min-width: 0;
}

.menu-title {
  display: flex;
  align-items: center;
  gap: 12px;
  color: inherit;
  font-size: 14px;
}

.menu-title .el-icon {
  font-size: 18px;
}

/* 功能区域样式 */
.function-section {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.function-header {
  padding: 8px 20px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
}

/* 会话区域样式 */
.session-section {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: transparent;
  overflow: hidden;
}

/* 会话列表标题样式 */
.session-header {
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  transition: all 0.3s ease;
  color: rgba(255, 255, 255, 0.9);
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
}

.session-header h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.session-icon {
  font-size: 16px;
  color: #ffffff;
}

/* 会话列表样式 */
.session-list {
  flex: 1;
  padding: 5px 10px;
  overflow-y: auto;
}

/* 添加新会话按钮 */
.add-session-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  margin-bottom: 8px;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px dashed rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-session-btn:hover {
  background-color: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

/* 会话项样式 */
.session-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  margin-bottom: 4px;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.session-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.session-item.active {
  background-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.session-content {
  flex: 1;
  min-width: 0;
}

.session-title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

.session-title span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
  max-width: 160px;
}

.session-meta {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
}

.session-actions {
  display: flex;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.session-item:hover .session-actions {
  opacity: 1;
}

.delete-icon {
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.delete-icon:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.1);
}

/* 空状态样式 */
.empty-sessions {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 10px;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
}

.empty-sessions .el-icon {
  font-size: 32px;
  margin-bottom: 10px;
  opacity: 0.5;
}

.empty-sessions p {
  margin: 0;
  font-size: 12px;
}

/* 折叠状态下的样式调整 */
.sidebar-collapsed .custom-menu {
  padding: 5px;
}

.sidebar-collapsed .menu-item {
  padding: 12px 5px;
  justify-content: center;
}

.sidebar-collapsed .menu-item .menu-content {
  display: flex;
  justify-content: center;
}

.sidebar-collapsed .menu-title span {
  display: none;
}

.sidebar-collapsed .menu-title .el-icon {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
}

.sidebar-collapsed .menu-item.active::before {
  width: 0;
}

.sidebar-collapsed .function-header,
.sidebar-collapsed .session-header,
.sidebar-collapsed .session-header h3 span,
.sidebar-collapsed .add-session-btn span,
.sidebar-collapsed .session-title span,
.sidebar-collapsed .session-meta,
.sidebar-collapsed .empty-sessions p {
  display: none;
}

.sidebar-collapsed .session-list {
  padding: 5px;
}

.sidebar-collapsed .session-item {
  justify-content: center;
  padding: 10px 2px;
  margin-bottom: 4px;
}

.sidebar-collapsed .session-item .session-content {
  display: flex;
  justify-content: center;
}

.sidebar-collapsed .session-actions {
  display: none;
}

/* 滚动条样式 */
.session-list::-webkit-scrollbar {
  width: 4px;
}

.session-list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.session-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
}

.session-list::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

/* 响应式调整 */
@media (max-width: 768px) {
  .sidebar-container {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 1000;
    height: 100vh;
    width: 250px !important;
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  
  .sidebar-container:not(.sidebar-collapsed) {
    transform: translateX(0);
  }
  
  .sidebar-container.sidebar-collapsed {
    transform: translateX(-100%);
  }
  
  .session-section {
    height: 250px;
  }
}
</style>