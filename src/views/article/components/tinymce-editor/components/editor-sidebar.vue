<script setup lang="ts">
import { ref } from "vue";
import { formatByte } from "@/utils";

const props = defineProps<{
  showSidebar: boolean;
  showResult: boolean;
  sidebarLoading: boolean;
  sidebarType: string;
  sidebarQuestion: string;
  headerHtml: string;
  sidebarList: any[];
  saveLoading: boolean;
  currentFileSize: number;
  isSizeOverLimit: boolean;
}>();

const emit = defineEmits([
  "update:showSidebar",
  "handleNoStream",
  "onCloseSidebarResult",
  "onSidebarInsert",
  "onSidebarDelete",
  "onSidebarQuoto",
  "clickAssistingItem",
  "scrollToElem",
]);

const activeName = ref("catalog");

const clickHeader = (event: MouseEvent) => {
  if ((<any>event.target).tagName !== "LI") return;
  event.preventDefault();
  const id = (<any>event.target).id;
  emit("scrollToElem", id);
};

const openDoi = (doi: string) => {
  window.open(`https://doi.org/${doi}`);
};
const openUrl = (url: string) => {
  window.open(url);
};

defineExpose({ activeName });
</script>
<template>
  <div class="sidebar" v-show="showSidebar" ref="sidebarRef">
    <svg-icon
      icon="chat-sidebar"
      class="icon-collapse rotate-180"
      @click="emit('update:showSidebar', false)"
      :size="16"
    ></svg-icon>
    <el-tabs v-model="activeName">
      <el-tab-pane
        v-if="headerHtml"
        :label="$t('copilot.outline')"
        name="catalog"
      >
        <ul
          class="header-container"
          v-html="headerHtml"
          @mousedown="(e) => clickHeader(e)"
        ></ul>
      </el-tab-pane>
      <el-tab-pane
        :label="$t('copilot.assisting')"
        name="assisting"
        v-loading="sidebarLoading"
      >
        <div class="search-result" v-if="showResult">
          <div div class="search-result-top">
            <div class="search-result-header">
              <div class="search-result-header-left">
                {{ $t("copilot." + sidebarType) }}
                <el-button
                  link
                  v-if="sidebarType !== 'referencePapers'"
                  @click="emit('handleNoStream')"
                  :disabled="sidebarLoading"
                >
                  <svg-icon :size="16" icon="copilot-refresh"></svg-icon>
                </el-button>
              </div>
              <svg-icon
                @click="emit('onCloseSidebarResult')"
                class="close-btn"
                :size="20"
                icon="copilot-close-small"
              ></svg-icon>
            </div>
            <div
              class="max-line-3 search-result-question"
              :title="sidebarQuestion"
            >
              {{ sidebarQuestion }}
            </div>
          </div>
          <div class="search-result-list">
            <el-empty
              size="mini"
              :description="$t('copilot.noData')"
              v-if="!sidebarList.length"
            />
            <template v-if="['brainstorm', 'header'].includes(sidebarType)">
              <div
                class="search-result-list-item"
                v-for="(item, index) in sidebarList"
                :key="index"
              >
                <div class="max-line-4" :title="item.data?.content">
                  {{ item.data?.content }}
                </div>
                <div class="footer-action">
                  <el-button
                    link
                    @click="
                      emit('onSidebarInsert', (item as any).data?.content)
                    "
                    ><svg-icon :size="16" icon="copilot-insert"></svg-icon
                    >{{ $t("copilot.insert") }}</el-button
                  >
                  <el-popconfirm
                    :title="$t('copilot.confirmDelete')"
                    icon="WarningFilled"
                    width="200"
                    @confirm="emit('onSidebarDelete', index)"
                    :teleported="false"
                  >
                    <template #reference>
                      <el-button link
                        ><svg-icon :size="16" icon="copilot-delete"></svg-icon
                        >{{ $t("copilot.delete") }}</el-button
                      >
                    </template>
                  </el-popconfirm>
                </div>
              </div>
            </template>
            <template v-else>
              <div
                class="search-result-list-item doc-item"
                v-for="(item, index) in sidebarList"
                :key="index"
              >
                <div
                  class="max-line-3 title"
                  :title="item.metadata?.article_info?.title || ''"
                >
                  {{ item.metadata?.article_info?.title || "" }}
                </div>
                <div class="sub-title">
                  {{
                    item.metadata?.article_info?.pub_date ||
                    item.metadata?.article_info?.year ||
                    ""
                  }}
                  <template v-if="item.metadata?.article_info?.IF"
                    >|
                    <span
                      :title="item.metadata?.article_info?.journal_full_name"
                      >{{ item.metadata?.article_info?.journal }}</span
                    >
                    | IF
                    {{ item.metadata?.article_info?.IF }}
                  </template>
                </div>
                <div class="action">
                  <el-button
                    link
                    class="status-item"
                    v-if="item.metadata?.article_info?.url"
                    @click="openUrl(item.metadata?.article_info?.url)"
                  >
                    <svg-icon :size="14" icon="copilot-link"></svg-icon>URL
                  </el-button>
                  <el-button
                    link
                    class="action-item"
                    v-if="item.metadata?.article_info?.doi"
                    @click="openDoi(item.metadata?.article_info?.doi)"
                  >
                    <svg-icon :size="16" icon="copilot-link"></svg-icon>DOI
                  </el-button>
                  <el-button
                    link
                    class="action-item"
                    v-if="item.metadata?.article_info?.pmc"
                    @click="
                      openUrl(
                        `https://www.ncbi.nlm.nih.gov/pmc/articles/${item.metadata?.article_info?.pmc}/pdf/`
                      )
                    "
                  >
                    <svg-icon :size="16" icon="copilot-pdf"></svg-icon>PDF
                  </el-button>
                </div>
                <blockquote class="max-line-5" :title="item.page_content || ''">
                  {{ item.page_content }}
                </blockquote>
                <div class="footer-action">
                  <el-button
                    link
                    @click="emit('onSidebarInsert', item.page_content)"
                    ><svg-icon :size="16" icon="copilot-insert"></svg-icon
                    >{{ $t("copilot.insert") }}</el-button
                  >
                  <el-button
                    link
                    @click="
                      emit(
                        'onSidebarQuoto',
                        item.metadata?.doc_hash,
                        item.metadata?.article_info?.title,
                        item.metadata?.article_info?.uid
                      )
                    "
                    ><svg-icon :size="16" icon="copilot-plus"></svg-icon
                    >{{ $t("copilot.quoto") }}</el-button
                  >
                </div>
              </div>
            </template>
          </div>
        </div>
        <template v-else>
          <div class="assisting-item">
            <el-button link @click="emit('clickAssistingItem', 'brainstorm')"
              ><svg-icon :size="16" icon="copilot-precise"></svg-icon
              >{{ $t("copilot.brainstorm") }}</el-button
            >
          </div>
          <!-- <div class="assisting-item">
            <el-button link @click="emit('clickAssistingItem', 'discover')"
              ><svg-icon :size="16" icon="copilot-doc-find"></svg-icon
              >{{ $t("copilot.discover") }}</el-button
            >
          </div> -->
          <div class="assisting-item">
            <el-button link @click="emit('clickAssistingItem', 'generate')"
              ><svg-icon :size="16" icon="copilot-circle-success"></svg-icon
              >{{ $t("copilot.generate") }}</el-button
            >
          </div>
          <div class="assisting-item">
            <el-button link @click="emit('clickAssistingItem', 'header')"
              ><svg-icon :size="16" icon="copilot-header"></svg-icon
              >{{ $t("copilot.header") }}</el-button
            >
          </div>
          <div class="assisting-item">
            <el-button link @click="emit('clickAssistingItem', 'introduction')"
              ><svg-icon :size="16" icon="copilot-frontier"></svg-icon
              >{{ $t("copilot.introduction") }}</el-button
            >
          </div>
        </template>
      </el-tab-pane>
    </el-tabs>
    <div class="file-size">
      <div :class="['used-capacity', { 'over-limit': isSizeOverLimit }]">
        {{ $t("copilot.usedCapacity") + formatByte(currentFileSize) }}
        <el-icon class="is-loading" style="margin-left: 4px" v-if="saveLoading">
          <Loading />
        </el-icon>
      </div>
      <div class="max-capacity">{{ $t("copilot.maxCapacity") }}20MB</div>
    </div>
  </div>
</template>
<style scoped lang="less">
.sidebar {
  width: 240px;
  box-shadow: inset 1px 0px 0px 0px #ebedf0;
  padding-left: 1px;
  border-radius: 0px 0px 0px 4px;
  position: absolute;
  right: 0;
  top: 48px;
  bottom: 0;
  z-index: 1;

  .icon-collapse {
    cursor: pointer;
    position: absolute;
    right: 24px;
    top: 20px;
    height: 16px;
    width: 16px;
    z-index: 1;
  }

  .el-tabs {
    --el-tabs-header-height: 60px;
    display: flex;
    // flex-direction: column;
    height: calc(100% - 78px);
    :deep(.el-tabs__active-bar) {
      height: 3px;
    }
    :deep(.el-tabs__item) {
      display: table-cell;
      vertical-align: bottom;
      font-size: 16px;
      font-weight: 400;
      line-height: 60px;
      padding: 0;
      &:last-child {
        margin-left: 24px;
      }
      &.is-active {
        font-weight: bold;
      }
    }
    :deep(.el-tabs__header) {
      margin: 0 24px 24px;
      z-index: 0;
    }

    :deep(.el-tabs__content) {
      height: calc(100% - 83px);
      overflow-y: auto;
      &:not(:hover) ::-webkit-scrollbar-thumb {
        background: transparent;
      }
      & ::selection {
        background: var(--el-color-primary-light-8);
      }
    }
  }

  .file-size {
    line-height: 20px;
    padding: 0 24px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    white-space: nowrap;
    // align-items: center;
    height: 64px;
    box-shadow: inset 0 1px 0 0 #ebedf0;

    .over-limit {
      color: #f5222d;
    }

    .max-capacity {
      color: #bec4cd;
    }
  }

  .header-container {
    list-style-type: none;
    padding-left: 24px;
    padding-right: 16px;
    margin: 0 0 14px;
    :deep(li) {
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      &:hover {
        text-decoration: underline;
      }
      &[type="H1"] {
        font-size: 20px;
        line-height: 30px;
        font-weight: bold;
        margin-bottom: 4px;
      }
      &[type="H2"] {
        font-size: 18px;
        line-height: 28px;
        margin-bottom: 4px;
        font-weight: bold;
      }
      &[type="H3"] {
        font-size: 16px;
        line-height: 24px;
        padding-left: 16px;
        margin-bottom: 4px;
        color: #414855;
      }
      &[type="H4"] {
        font-size: 14px;
        line-height: 22px;
        padding-left: 32px;
        margin-bottom: 4px;
        color: #414855;
      }
      &[type="H5"] {
        font-size: 12px;
        line-height: 18px;
        padding-left: 48px;
        margin-bottom: 4px;
        color: #414855;
      }
    }
  }

  .assisting-item {
    padding-left: 20px;
    height: 36px;

    .el-button.is-link {
      color: #232332;
      font-size: 14px;
      &:hover {
        color: var(--el-color-primary);
      }
      .svg-icon {
        margin-right: 4px;
      }
    }
  }

  .search-result {
    display: flex;
    flex-direction: column;
    &-top {
      position: sticky;
      top: 0;
      z-index: 1;
      margin-left: 1px;
      background: #fff;
      padding-bottom: 24px;
    }

    &-header {
      font-size: 16px;
      font-weight: bold;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 16px;
      &-left {
        display: flex;
        align-items: center;

        .svg-icon {
          margin-left: 4px;
        }
      }
      .close-btn:not(:hover) {
        color: #232332;
      }
      .svg-icon {
        color: #939cab;
        cursor: pointer;
        &:hover {
          color: var(--el-color-primary);
        }
      }
    }

    &-question {
      font-weight: bold;
      line-height: 22px;
      margin: 20px 16px;
      // border-bottom: 1px solid #ebedf0;
      &::after {
        content: "";
        position: absolute;
        bottom: 24px;
        left: 16px;
        right: 16px;

        border-bottom: 1px solid #ebedf0;
      }
    }

    &-list {
      flex: 1;
      margin-left: 1px;

      &-item {
        padding: 16px;
        line-height: 22px;
        position: relative;
        color: #414855;
        .title {
          font-weight: bold;
          color: #232332;
        }
        .sub-title {
          font-size: 12px;
          line-height: 18px;
        }

        blockquote {
          border-left: 2px solid #ebedf0;
          padding-left: 8px;
          margin-left: 0;
          font-size: 12px;
          line-height: 18px;
          margin: 8px 0 0;
        }

        .svg-icon {
          margin-right: 4px;
        }

        .footer-action {
          display: none;
          position: absolute;
          bottom: 0;
          right: 0;
          left: 0;
          padding: 16px 0;
          background: linear-gradient(
            180deg,
            rgba(239, 250, 249, 0) 0%,
            #EFFAF9 25%,
            #EFFAF9 100%
          );
          justify-content: center;
          .el-button.is-link:not(:hover) {
            color: #232332;
          }
        }
        &:hover {
          color: var(--el-color-primary);
          background: var(--el-color-primary-light-10);
          border-radius: 2px;
          .title {
            color: var(--el-color-primary);
          }
          .el-button {
            color: var(--el-color-primary);
          }
          .footer-action {
            display: flex;
            border-radius: 2px;

            .el-button + .el-button {
              margin-left: 36px;
            }
          }
        }
      }
    }
  }
}
</style>
