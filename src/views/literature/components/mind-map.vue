<template>
  <div class="container" v-loading="loading" @contextmenu.prevent="handleContextMenu">
    <div class="download_btn">
      <el-button @click="fullScreenFun" :disabled="!isComplete">{{$t('copilot.fullScreen')}}</el-button>
      <el-button @click="copyAsImage" type="primary" :loading="copyLoading" :disabled="!isComplete">{{$t('copilot.copy')}}</el-button>
    </div>

    <div ref="mindContainer" class="mindmap-container" v-show="!noData"></div>
    <div ref="hideContainer" class="mindmap-container hide_conter"></div>
    <el-empty
        style="margin-top: 25vh"
        class="nodata"
        v-if="!loading && noData"
        :description="$t('copilot.noData')"
        :image-size="180"
        :image="noDataImg"
    />
  </div>
  <div v-show="showContextMenu" :style="menuStyle" class="context-menu">
    <el-button type="primary" size="small" circle @click="addNode">
      <el-icon><Plus /></el-icon>
    </el-button>
    <el-button type="warning" size="small" circle @click="editNode">
      <el-icon><Edit /></el-icon>
    </el-button>
    <el-button type="danger" size="small" circle @click="deleteNode">
      <el-icon><Delete /></el-icon>
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, onUnmounted,onBeforeUnmount } from 'vue';
import jsMind from 'jsmind';
import 'jsmind/style/jsmind.css';
import { ElMessage } from 'element-plus';
import html2canvas from 'html2canvas';
import {creatSSE, handleStop} from "@/views/literature/config/mind-map";
import {libraryServices} from "@/services";
import noDataImg from "@/assets/img/copilot/nodata.svg";
import {cloneDeep} from "lodash";
import i18n from "@/locales";

const props = defineProps<{
  curLibraryInfo?: any;
}>();
const mindContainer = ref<HTMLElement>();
const hideContainer = ref<HTMLElement>();
const jm = ref<any>(null);
const jm1 = ref<any>(null);
const showContextMenu = ref(false);
const loading = ref(false);
const selectedNodeElement = ref<HTMLElement | null>(null);
const menuStyle = ref({ top: '0px', left: '0px' });
let selectedNodeId: string | null = null;
const mindData = ref<{
  meta: { name: string };
  format: string;
  data: Array<{
    id: string;
    parentid: string | null;
    topic: string;
    [key: string]: any
  }>;
}>({
  meta: { name: 'Vue3思维导图' },
  format: 'node_array',
  data:  [],
});
onMounted(() => {
  if (!mindContainer.value) return;
  let options = {
    container: mindContainer.value,
    editable: true,
    theme: 'primary',
    mode:"side",
    image: {
      crossOrigin: 'anonymous'
    },
    view: {
      engine: 'canvas',
      hmargin: 100,
      vmargin: 50,
      scale: 0.1,
      line_width: 2,
      line_color: '#0fa091',
      line_style: 'curved',
      draggable: true,
      node_overflow: 'wrap',
      zoom: {
        min: 0.1,
        max: 2.1,
        step: 0.1,
      },
      custom_node_render: null,
    },
  };
  jm.value = new jsMind(options);

  getData();
  window.addEventListener('keydown', handleKeyDown);
  reloadHideMind();
});

onBeforeUnmount(() => {
  handleStop();
})

const reloadHideMind = () => {
  if (!hideContainer.value) return;
  let options1 = {
    container: hideContainer.value,
    editable: true,
    theme: 'primary',
    image: {
      crossOrigin: 'anonymous'
    },
    view: {
      engine: 'canvas',
      hmargin: 100,
      vmargin: 50,
      line_width: 2,
      line_color: '#0fa091',
      line_style: 'curved',
      draggable: true,
      zoom: {
        min: 0.5,
        max: 2.1,
        step: 0.1,
      },
      custom_node_render: null,
    },
  };
  jm1.value = new jsMind(options1);
}
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
const noData = ref(false);
const twQueue = ref<any[]>([]);
const typewriter = ref(null);
const isComplete = ref(false);

const initTypewriter = (element:any, text:string,nodeid:string) => {
  const textArray = text.split('');
  let addText = '';
  let index = 0;
  const timer = setInterval(() => {
    if (index < textArray.length) {
      addText += textArray[index];
      jm.value.enable_edit();
      jm.value.update_node(nodeid, addText);
      index++;
    } else {
      jm.value.disable_edit();
      clearInterval(timer);
    }
  }, 15);
};
const getData = async () => {
  loading.value = true;
  const params = {
    option: 1,
    doc_hash: props.curLibraryInfo?.doc_hash || ""
  }

  creatSSE('/chat_svr/docdb_mind_map',
      params,
      async (htmlValue:any)=>{
        const {data} = htmlValue;
        const node = {
          ...data,
          parentid: data.parent,
          topic: data.label,
          isroot: !data.parent,
          'data-tooltip': data.label,
        }
        const {parentid,id,topic,stream_status} = node;
        console.log(node)
        isComplete.value = stream_status === 'completed';
        if(isComplete.value){
          jm1.value.show(mindData.value);
        }
        mindData.value.data.push(node);
        loading.value = false;
        if(node.isroot){
          jm.value.show(mindData.value);
          jm.value?.enable_edit();
        }else{
          jm.value?.enable_edit();
          await jm.value.add_node(parentid, id, '',{});
          initTypewriter('', topic,id)
        }
        nextTick(()=>{
          jm.value.view?.set_zoom(0.6,{x:1,y:1})
        })
      },
      ()=>{

      },
  )
}

const handleKeyDown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
    e.preventDefault();
    undo();
  }
};
const saveState = () => {
  if (!jm.value) return;
  const state = jm.value.get_data('node_array');
  history.value = history.value.slice(0, currentStep.value + 1);
  history.value.push(state);
  currentStep.value = history.value.length - 1;
};
const history = ref<any[]>([]);
const currentStep = ref(-1);
const undo = () => {
  if (currentStep.value <= 0) {
    return;
  }
  currentStep.value--;
  jm.value?.show(history.value[currentStep.value]);
};

const {t} = i18n.global;
const copyLoading = ref(false)
const copyAsImage = async () => {
  if (!hideContainer.value) return;
  
  copyLoading.value = true;
  
  setTimeout(async () => {
    try {
      const nodeElement = hideContainer.value as HTMLElement;
      const {offsetWidth: width, offsetHeight: height} = (hideContainer.value?.firstChild?.firstChild as HTMLElement) || {};
      nodeElement.style.width = width + 'px';
      nodeElement.style.height = `${height}px`;
      const canvas = await html2canvas(nodeElement, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        scale: 1
      } as any);
      const blob = await new Promise<Blob | null>(resolve =>
          canvas.toBlob(resolve, 'image/png')
      )
      if (!blob) throw new Error('Canvas转换失败')

      if (navigator.clipboard?.write) {
        try {
          window.focus();
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ])
          ElMessage.success(t('copilot.hasCopy'))
        } catch (clipboardError) {
          console.warn('剪贴板操作失败，尝试其他复制方案:', clipboardError)
          
          try {
            const dataUrl = canvas.toDataURL('image/png')
            await navigator.clipboard.writeText(dataUrl)
            ElMessage.success(t('copilot.hasCopy'))
          } catch (textError) {
            console.error('所有复制方案都失败了:', textError)
            try {
              const dataUrl = canvas.toDataURL('image/png')
              const link = document.createElement('a')
              link.href = dataUrl
              link.download = 'mindmap.png'
              document.body.appendChild(link)
              link.click()
              document.body.removeChild(link)
              ElMessage.success(t('copilot.hasDownload'))
            } catch (downloadError) {
              console.error('下载失败:', downloadError)
            }
          }
        }
      }
      else {
        try {
          const dataUrl = canvas.toDataURL('image/png')
          const textArea = document.createElement('textarea')
          textArea.value = dataUrl
          textArea.style.position = 'fixed'
          textArea.style.opacity = '0'
          document.body.appendChild(textArea)
          textArea.select()
          const successful = document.execCommand('copy')
          document.body.removeChild(textArea)
          
          if (successful) {
            ElMessage.success(t('copilot.hasCopy'))
          } else {
            throw new Error('复制失败')
          }
        } catch (error) {
          console.error('复制失败:', error)
          ElMessage.error('复制失败，您的浏览器可能不支持此功能')
        }
      }
      } catch (error) {
        console.error('复制失败:', error)
      } finally {
        copyLoading.value = false;
      }
  }, 50);
};

const fullScreenFun = () =>{
  if (!mindContainer.value) return;
  (mindContainer.value as any).style.backgroundColor = '#fff';
  (mindContainer.value as any).style.display = 'flex';
  (mindContainer.value as any).style.justifyContent = 'center';
  (mindContainer.value as any).style.alignItems = 'center';

  if ((mindContainer.value as any).requestFullscreen) {
    (mindContainer.value as any).requestFullscreen();
  } else if ((mindContainer.value as any).mozRequestFullScreen) {
    (mindContainer.value as any).mozRequestFullScreen();
  } else if ((mindContainer.value as any).webkitRequestFullscreen) {
    (mindContainer.value as any).webkitRequestFullscreen();
  } else if ((mindContainer.value as any).msRequestFullscreen) {
    (mindContainer.value as any).msRequestFullscreen();
  }
}

const addNode = () => {
  if (!jm.value || !selectedNodeId) return;

  const newNodeId = `node_${Date.now()}`;
  jm.value.add_node(selectedNodeId, newNodeId, '新节点', {});
  saveState();
  showContextMenu.value = false;
};

const editNode = () => {
  if (!jm.value || !selectedNodeId) return;

  const node = jm.value.get_node(selectedNodeId);
  if (node) {
    jm.value.edit_node(node);
  }
  showContextMenu.value = false;
};

const deleteNode = () => {
  if (!jm.value || !selectedNodeId) return;
  jm.value.remove_node(selectedNodeId);
  saveState();
  showContextMenu.value = false;
};

const addSiblingNode = () => {
  if (!jm.value || !selectedNodeId) return;

  const parentNode = jm.value.get_node(selectedNodeId)?.parent;
  if (!parentNode) return;

  const newNodeId = `node_${Date.now()}`;
  jm.value.add_node(parentNode.id, newNodeId, '同级节点', {});
  saveState();
  showContextMenu.value = false;
};

const handleContextMenu = (e: MouseEvent) => {
  e.preventDefault()
};

const refreshMindMap = () => {
  if (jm.value) {
    nextTick(() => {
      if (mindContainer.value && mindContainer.value.offsetWidth > 0 && mindContainer.value.offsetHeight > 0) {
        loading.value = true;
        jm.value.show(mindData.value);
        setTimeout(()=>{
          loading.value = false;
        },500)
      }
    });
  }
};

defineExpose({
  refreshMindMap
});
</script>

<style scoped lang="less">
.container{
  position: relative;
  width: 100%;
  height: 100%;
}

.mindmap-container{
  width: 100%;
  height: 100%;
}

.context-menu {
  position: fixed;
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  z-index: 9999;
  border-radius: 4px;
  padding: 8px;
  display: flex;
  gap: 4px;
}

.context-menu .el-button {
  justify-content: flex-start;
  margin-left: 0px!important;
}

:deep(jmnode){
  border: none;
  background-color: #f3f5f7 !important;
  color: #333 !important;
  font-size: 14px;
  max-width: unset;
  box-shadow: unset;
}

:deep(jmnode[nodeid="root"]) {
}

.download_btn{
  position: absolute;
  right: 24px;
  z-index: 1000;
}
:deep(.theme-primary){
  jmexpander{
    margin-top: 1px;
    z-index: 111;
    background: #fff;
  }
}
.hide_conter{
  z-index: -1111111;
  position: absolute;
}
:deep([nodeid="root"]){
  max-width: 250px;
}
</style>

