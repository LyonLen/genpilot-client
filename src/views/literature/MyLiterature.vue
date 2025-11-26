<template>
  <div class="my-literature-container">
    <!-- 左侧文献库列表 -->
    <div class="literature-sidebar">
      <el-button type="primary" class="new-library-btn" @click="handleNewLibrary">
        <el-icon><Plus /></el-icon>
        <span>新建文献库</span>
      </el-button>
      
      <div class="library-list">
        <div
          v-for="library in libraries"
          :key="library.id"
          class="library-item"
          :class="{ active: activeLibraryId === library.id }"
          @click="selectLibrary(library.id)"
        >
          <div class="library-content">
            <el-icon><Folder /></el-icon>
            <span class="library-name">{{ library.name }}</span>
            <span class="library-count">{{ library.count }}</span>
          </div>
          <div v-if="activeLibraryId === library.id" class="library-actions">
            <el-tooltip content="删除" placement="right">
              <el-icon class="action-icon" @click.stop="deleteLibrary(library.id)">
                <Delete />
              </el-icon>
            </el-tooltip>
            <el-tooltip content="移动/复制" placement="right">
              <el-icon class="action-icon" @click.stop="moveLibrary(library.id)">
                <FolderOpened />
              </el-icon>
            </el-tooltip>
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="literature-main">
      <db-details
        v-if="activeLibrary"
        :cur-db="activeLibrary"
        @redicet:tree="handleRedirectTree"
        @select-change="handleSelectChange"
        @show-subscribe="handleShowSubscribe"
      />
      <div v-else class="empty-state">
        <p>请选择一个文献库</p>
      </div>
    </div>

    <!-- 底部状态栏 -->
    <div class="status-bar">
      <span class="storage-info">已用存储: {{ storageUsed }}/{{ storageTotal }}</span>
      <el-button type="warning" size="small" @click="handleUpgrade">升级</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import {
  Plus,
  Folder,
  FolderOpened,
  Delete,
  Search,
  User,
  Share,
  Document,
} from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import DbDetails from './components/db-details.vue';

// 文献库数据
interface Library {
  id: number;
  name: string;
  count: number;
}

// 文献数据
interface Literature {
  id: number;
  title: string;
  authors: string[];
  publishDate: string;
  journal: string;
  impactFactor: number;
  doi: string;
  hasPdf: boolean;
  tags?: string[];
}

// 响应式数据
const activeLibraryId = ref<number>(1);
const libraries = ref<Library[]>([
  { id: 1, name: 'Quantum Computing Research', count: 2 },
  { id: 2, name: 'NeurIPS 2023', count: 2 },
  { id: 3, name: 'Deep Learning Applications', count: 2 },
  { id: 4, name: 'Quantum Computing Theory', count: 2 },
  { id: 5, name: 'Biomedical Engineering', count: 2 },
]);

const literatureList = ref<Literature[]>([
  {
    id: 1,
    title: 'Physical findings',
    authors: ['Jennifer Furin'],
    publishDate: '2025-12-21',
    journal: 'Lancet (London, England)',
    impactFactor: 88.5,
    doi: '10.1016/S0140-6736(24)02627-8',
    hasPdf: false,
    tags: ['人工智能'],
  },
  {
    id: 2,
    title: 'STAMP. Single-cell transcriptomics analysis and multimodal profiling through imaging',
    authors: [
      'Emanuele Pitino',
      'Anna Pascual-Reguant',
      'Felipe Segato-Dezem',
      'Kellie Wise',
    ],
    publishDate: '2025-06-17',
    journal: 'Cell',
    impactFactor: 45.5,
    doi: '10.1016/j.cell.2025.05.027',
    hasPdf: false,
    tags: ['single-cell 实验方法可借鉴'],
  },
  {
    id: 3,
    title: 'The neurological toll of CAR T cell therapy',
    authors: ['Meghan B Ward', 'Giedre Krenciute'],
    publishDate: '2025-06-12',
    journal: 'Cell',
    impactFactor: 45.5,
    doi: '10.1016/j.cell.2025.04.031',
    hasPdf: false,
  },
  {
    id: 4,
    title: 'Pathogenicity and virulence of lumpy skin disease virus: A comprehensive update',
    authors: ['Naveen Kumar', 'Shalini Sharma', 'Bhupendra N Tripathi'],
    publishDate: '2025-12',
    journal: 'Virulence',
    impactFactor: 5.5,
    doi: '10.1080/21505594.2025.2495108',
    hasPdf: true,
  },
  {
    id: 5,
    title: 'PRECISE framework: Enhanced radiology reporting with GPT for improved readability, reliability, and patient-centered care',
    authors: [
      'Satvik Tripathi',
      'Liam Mutter',
      'Meghana Muppuri',
      'Suhani Dheer',
    ],
    publishDate: '2025-06',
    journal: 'European journal of radiology',
    impactFactor: 3.2,
    doi: '10.1016/j.ejrad.2025.112124',
    hasPdf: true,
  },
]);

const loading = ref(false);
const searchKeyword = ref('');
const contentType = ref('');
const journal = ref('');
const publishYear = ref('');
const minImpactFactor = ref('');
const maxImpactFactor = ref('');
const tags = ref('');
const sortBy = ref('date-desc');
const selectAll = ref(false);
const selectedItems = ref<number[]>([]);
const currentPage = ref(1);
const pageSize = ref(20);
const storageUsed = ref('0.4G');
const storageTotal = ref('1G');

// 计算属性
const totalCount = computed(() => literatureList.value.length);
const selectedCount = computed(() => selectedItems.value.length);

// 当前选中的文献库
const activeLibrary = computed(() => {
  const library = libraries.value.find((lib) => lib.id === activeLibraryId.value);
  if (!library) return null;
  // 转换为 db-details 组件需要的格式
  return {
    md5: library.id.toString(),
    title: library.name,
    isOffical: false, // 根据实际需求设置
  };
});

// 方法
const selectLibrary = (id: number) => {
  activeLibraryId.value = id;
  // 这里可以加载对应文献库的文献列表
  loadLiteratureList(id);
};

const loadLiteratureList = (libraryId: number) => {
  loading.value = true;
  // 模拟加载数据
  setTimeout(() => {
    loading.value = false;
  }, 500);
};

const handleNewLibrary = () => {
  ElMessageBox.prompt('请输入文献库名称', '新建文献库', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
  })
    .then(({ value }) => {
      if (value) {
        const newLibrary: Library = {
          id: libraries.value.length + 1,
          name: value,
          count: 0,
        };
        libraries.value.push(newLibrary);
        ElMessage.success('文献库创建成功');
      }
    })
    .catch(() => {});
};

const deleteLibrary = (id: number) => {
  ElMessageBox.confirm('确定要删除这个文献库吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      libraries.value = libraries.value.filter((lib) => lib.id !== id);
      if (activeLibraryId.value === id) {
        activeLibraryId.value = libraries.value[0]?.id || 0;
      }
      ElMessage.success('删除成功');
    })
    .catch(() => {});
};

const moveLibrary = (id: number) => {
  ElMessage.info('移动/复制功能开发中');
};

const handleSearch = () => {
  // 实现搜索逻辑
  ElMessage.info('搜索功能开发中');
};

const handleLibraryManagement = () => {
  ElMessage.info('文献库管理功能开发中');
};

const handleUploadLiterature = () => {
  ElMessage.info('上传文献功能开发中');
};

const handleSelectAll = (val: boolean) => {
  if (val) {
    selectedItems.value = literatureList.value.map((item) => item.id);
  } else {
    selectedItems.value = [];
  }
};

const handleItemSelect = (id: number, selected: boolean) => {
  if (selected) {
    if (!selectedItems.value.includes(id)) {
      selectedItems.value.push(id);
    }
  } else {
    selectedItems.value = selectedItems.value.filter((itemId) => itemId !== id);
  }
  selectAll.value = selectedItems.value.length === literatureList.value.length;
};

const handleGenerateSummary = () => {
  ElMessage.info('生成综述功能开发中');
};

const handleGenerateCitation = () => {
  ElMessage.info('生成引用功能开发中');
};

const handleBatchDelete = () => {
  ElMessageBox.confirm(`确定要删除选中的 ${selectedCount.value} 篇文献吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      literatureList.value = literatureList.value.filter(
        (item) => !selectedItems.value.includes(item.id)
      );
      selectedItems.value = [];
      selectAll.value = false;
      ElMessage.success('删除成功');
    })
    .catch(() => {});
};

const handleBatchCopy = () => {
  ElMessage.info('复制功能开发中');
};

const handleShare = (id: number) => {
  ElMessage.info('分享功能开发中');
};

const handleAddToLibrary = (id: number) => {
  ElMessage.info('添加到文献库功能开发中');
};

const handleSizeChange = (size: number) => {
  pageSize.value = size;
  currentPage.value = 1;
};

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const handleUpgrade = () => {
  ElMessage.info('升级功能开发中');
};

// db-details 组件事件处理
const handleRedirectTree = (treeId: string) => {
  // 处理树形导航重定向
  console.log('Redirect to tree:', treeId);
};

const handleSelectChange = (data: any) => {
  // 处理选择变化
  console.log('Select change:', data);
};

const handleShowSubscribe = (data: any) => {
  // 处理显示订阅
  console.log('Show subscribe:', data);
};

// 初始化
onMounted(() => {
  loadLiteratureList(activeLibraryId.value);
});
</script>

<style scoped>
.my-literature-container {
  display: flex;
  height: 100%;
  background-color: #f5f5f5;
}

/* 左侧文献库列表 */
.literature-sidebar {
  width: 250px;
  background-color: #fff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  padding: 16px;
}

.new-library-btn {
  width: 100%;
  margin-bottom: 16px;
}

.library-list {
  flex: 1;
  overflow-y: auto;
}

.library-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  margin-bottom: 4px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.library-item:hover {
  background-color: #f5f7fa;
}

.library-item.active {
  background-color: #ecf5ff;
  color: #409eff;
}

.library-content {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.library-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.library-count {
  font-size: 12px;
  color: #909399;
  background-color: #f0f0f0;
  padding: 2px 8px;
  border-radius: 10px;
}

.library-actions {
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.3s;
}

.library-item:hover .library-actions {
  opacity: 1;
}

.action-icon {
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.3s;
}

.action-icon:hover {
  background-color: #e4e7ed;
}

/* 主内容区 */
.literature-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 顶部筛选栏 */
.filter-bar {
  background-color: #fff;
  padding: 16px;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search-section {
  width: 100%;
}

.search-input {
  width: 100%;
}

.filter-section {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-select {
  min-width: 150px;
}

.action-section {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.user-avatar {
  cursor: pointer;
}

/* 批量操作栏 */
.batch-actions-bar {
  background-color: #fff;
  padding: 12px 16px;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.selection-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.total-count,
.selected-count {
  font-size: 14px;
  color: #606266;
}

.batch-actions {
  display: flex;
  gap: 8px;
}

/* 文献列表 */
.literature-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background-color: #f5f5f5;
}

.literature-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.literature-item {
  background-color: #fff;
  padding: 16px;
  border-radius: 8px;
  display: flex;
  gap: 12px;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.literature-item:hover {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.literature-item.selected {
  border-color: #409eff;
  background-color: #ecf5ff;
}

.item-checkbox {
  flex-shrink: 0;
}

.item-content {
  flex: 1;
  min-width: 0;
}

.item-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 8px 0;
  line-height: 1.5;
}

.item-authors {
  font-size: 14px;
  color: #606266;
  margin-bottom: 8px;
}

.item-meta {
  font-size: 13px;
  color: #909399;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.separator {
  margin: 0 4px;
}

.impact-factor {
  font-weight: 500;
  color: #409eff;
}

.quartile {
  background-color: #409eff;
  color: #fff;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
  margin-left: 4px;
}

.pdf-icon {
  margin-left: 8px;
  color: #f56c6c;
  cursor: pointer;
}

.item-tags {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tag-item {
  margin: 0;
}

.add-tag-icon {
  cursor: pointer;
  color: #909399;
  transition: color 0.3s;
}

.add-tag-icon:hover {
  color: #409eff;
}

.item-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
}

/* 分页 */
.pagination-container {
  background-color: #fff;
  padding: 16px;
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: center;
}

/* 底部状态栏 */
.status-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  background-color: #fff;
  border-top: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  z-index: 100;
}

.storage-info {
  font-size: 12px;
  color: #909399;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #909399;
  font-size: 14px;
}
</style>

