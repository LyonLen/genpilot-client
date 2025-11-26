<template>
  <div class="tags-manager">
    <div class="tags-container">
      <transition-group name="tag" tag="div" class="tag-list" >
        <template v-if="props.tags?.length">
          <div v-for="(tag, index) in props.tags"
            :key="index"
            class="tag-item"
            :class="{ 'editing': editingIndex === index }"
          >
            <!-- 显示状态 -->
            <el-tag
              v-if="editingIndex !== index"
              :closable="isEditable"
              :disable-transitions="false"
              @close="removeTag(index)"
              @dblclick.stop="editTag(index)"
              class="tag-display"
              :class="{ 'readonly': !isEditable }"
              type="info"
            >
              {{ tag }}
            </el-tag>
            
            <!-- 编辑状态 -->
            <el-input
              v-else
              v-model="editingTagValue"
              ref="tagInputRef"
              class="tag-edit-input"
              size="small"
              @keyup.enter="saveEditTag(index)"
              @keyup.esc="cancelEditTag"
              @blur="handleBlur(index)"
            />
          </div>
        </template>
        <!-- 添加标签按钮 -->
        <el-input
          v-if="tagInputVisible && isEditable"
          ref="tagInputRef"
          v-model="tagInputValue"
          class="tag-input"
          size="small"
          @keyup.enter="addTag"
          @keyup.esc="tagInputVisible = false"
          @blur="addTag"
        />
        <el-button
          v-if="!tagInputVisible && isEditable"
          class="tag-add-btn"
          size="small"
          @click="showTagInput"
        >
          <svg-icon
              icon="copilot-add"
              :size="14"
          ></svg-icon>
          <span style="margin-top: 2px;">{{ t('library.tags.add') }}</span>
        </el-button>
      </transition-group>
      
      
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, computed } from 'vue';
import { ElMessage } from 'element-plus';
import { libraryServices } from "@/services";
import { useI18n } from 'vue-i18n';
import {useLibraryStore} from "@/stores";

const {setCurLibraryInfo} = useLibraryStore();
const props = defineProps<{
  tags: string[];
  readonly?: boolean;
  editable?: boolean;
  libraryIds: string[];
  documentId: string;
  autoSave?: boolean;
  onTagsChange?: (tags: string[]) => void;
  curLibrary?: any
}>();

const emit = defineEmits<{
  'update:tags': [tags: string[]];
  'tags-change': [tags: string[]];
  'refresh': [];
  'tag-added': [tag: string];
  'tag-removed': [tag: string];
  'tag-updated': [oldTag: string, newTag: string];
}>();

const tagInputVisible = ref(false);
const tagInputValue = ref('');
const editingIndex = ref<number>(-1);
const editingTagValue = ref('');
const tagInputRef = ref();
const options = ref<number>(1);

const { t } = useI18n();

const isEditable = computed(() => {
  return props.editable !== false && !props.readonly;
});

const showTagInput = () => {  
  tagInputVisible.value = true;
  tagInputValue.value = '';
  nextTick(() => {
    setTimeout(() => {
      const inputElement = tagInputRef.value?.$el?.querySelector('input') || tagInputRef.value?.input;
      if (inputElement) {
        inputElement.focus();
      }
    }, 50);
  });
};

const addTag = () => {  
  const newTag = tagInputValue.value.trim();
  options.value = 1;
  if (newTag) {
    if (!(props.tags || []).includes(newTag)) {
      const newTags = [...(props.tags || []), newTag];
      handleTagsChange(newTags);
    } else {
      ElMessage.warning(t('library.tags.alreadyExists'));
    }
  }
  tagInputVisible.value = false;
  tagInputValue.value = '';
};

const removeTag = (index: number) => {
  if (!isEditable.value) return;

  if (editingIndex.value === index) {
    editingIndex.value = -1;
    editingTagValue.value = '';
  }
  options.value = 2;
  const removedTag = props.tags[index];
  const newTags = props.tags.filter((_, i) => i !== index);
  handleTagsChange([removedTag], true);
};

const editTag = (index: number) => {
  if (!isEditable.value) return;

  if (editingIndex.value === index) return;

  if (editingIndex.value !== -1) {
    saveEditTag(editingIndex.value);
  }

  editingIndex.value = index;
  editingTagValue.value = props.tags[index];
  nextTick(() => {
    setTimeout(() => {
      const inputElement = tagInputRef.value[0] || tagInputRef.value;
      if (inputElement) {
        inputElement.focus();
      }
    }, 50);
  });
};

const handleBlur = (index: number) => {
  if (editingIndex.value === index) {
    editingIndex.value = -1;
    editingTagValue.value = '';
  }
};

const saveEditTag = (index: number) => {
  if (!isEditable.value) return;
  if (editingIndex.value !== index) return;

  const oldTag = props.tags[index];
  const newTag = editingTagValue.value.trim();

  if (newTag && newTag !== oldTag) {
    const existingTags = props.tags.filter((_, i) => i !== index);
    if (!existingTags.includes(newTag)) {
      const newTags = [...props.tags];
      newTags[index] = newTag;
      options.value = 3;
      handleTagsChange(newTags);
    } else {
      ElMessage.warning(t('library.tags.alreadyExists'));
    }
  }
  editingIndex.value = -1;
  editingTagValue.value = '';
};

const cancelEditTag = () => {
  editingIndex.value = -1;
  editingTagValue.value = '';
};

const handleTagsChange = async (tags: string[], isRemove = false) => {
  if (isRemove) {
    const newTags = props.tags.filter(tag => !tags.includes(tag));
    emit('update:tags', newTags);
    emit('tags-change', newTags);
    
    if (props.onTagsChange) {
      props.onTagsChange(newTags);
    }
    
    if (!!props.autoSave && props.documentId && props.libraryIds.length > 0) {
      await saveTagsToServer(tags, isRemove);
    }
  } else {
    emit('update:tags', tags);
    emit('tags-change', tags);
    
    if (props.onTagsChange) {
      props.onTagsChange(tags);
    }
    
    if (!!props.autoSave && props.documentId && props.libraryIds.length > 0) {
      await saveTagsToServer(tags, isRemove);
    }
  }
};

const saveTagsToServer = async (tags: string[], isRemove = false, option?: any) => {
  try {
    const params = {
      doc_hash: props.documentId,
      docdb_id: props.libraryIds,
      tag: tags,
      options: (option || options.value) as number
    };
    const res = await libraryServices.tagOptions(params);
    if(res.ret === 0) {
      const finalTags = isRemove 
        ? props.tags.filter(tag => !tags.includes(tag))
        : tags;
      setCurLibraryInfo({...(props.curLibrary || {}),tag:finalTags});
      emit('refresh');
    }else{
      ElMessage.error(res.msg);
    }
  } catch (error) {
    console.error('保存标签失败:', error);
    ElMessage.error(t('library.tags.saveFailed'));
    emit('refresh');
  }
};

defineExpose({ saveTagsToServer });
</script>

<style scoped>
.tags-manager {
  width: 100%;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-right: 8px;
}

.tag-item {
  display: inline-block;
  transition: all 0.2s ease;
}

.tag-display {
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
  background: #F3F5F7;
  border-radius: 2px;
  padding: 8px;
  border: 0px;
  font-size: 12px;
  color: #939CAB;
  line-height: 12px
}

.tag-display.readonly {
  cursor: default;
  pointer-events: none;
}

.tag-edit-input {
  width: 120px;
  margin: 0;
}

.tag-input {
  width: 120px;
  margin: 0;
}

.tag-add-btn {
  background: #F3F5F7;
  border-radius: 2px;
  font-size: 12px;
  color: #232332;
  padding: 0px 8px;
  border: none;
  span{
    display: inline-flex;
    align-items: center;
  }
}

.tag-add-btn:hover {
  color: #0FA091;
  border-color: #0FA091;
  :deep(.svg-icon){
    color: #0FA091!important;
  }
}

.tag-enter-active,
.tag-leave-active {
  transition: all 0.3s ease;
}

.tag-enter-from {
  opacity: 0;
  transform: scale(0.8);
}

.tag-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

.tag-move {
  transition: transform 0.3s ease;
}
</style>

