<!--
  PageBuilder.vue - 頁面建構器主組件
  
  這是整個頁面建構器應用的主容器組件，負責：
  1. 應用程式的整體佈局管理
  2. 工具列和操作按鈕的管理
  3. 側邊欄的摺疊和展開控制
  4. 項目的保存、載入和導出功能
  5. 預覽功能的實現
  6. 快捷鍵支援
  
  組件結構：
  - 頂部工具列：包含新建、保存、載入、導出和預覽按鈕
  - 左側組件庫：可摺疊的組件選擇面板
  - 中央畫布：主要的設計區域
  - 右側屬性編輯器：選中組件的屬性設定面板
  - 對話框：導出代碼和預覽功能的彈出視窗
-->
<template>
  <div class="page-builder">
    <!-- 主工具列：包含應用標題和所有主要操作按鈕 -->
    <div class="main-toolbar">
      <!-- 左側：應用標題 -->
      <div class="toolbar-left">
        <h1 class="app-title">
          <Layers class="title-icon" />
          頁面建構器
        </h1>
      </div>
      
      <!-- 中央：項目管理按鈕組 -->
      <div class="toolbar-center">
        <el-button-group>
          <!-- 新建項目按鈕 -->
          <el-button size="small" @click="newProject">
            <Plus class="toolbar-icon" />
            新建
          </el-button>
          <!-- 保存項目按鈕 -->
          <el-button size="small" @click="saveProject">
            <Save class="toolbar-icon" />
            保存
          </el-button>
          <!-- 載入項目按鈕 -->
          <el-button size="small" @click="loadProject">
            <FolderOpen class="toolbar-icon" />
            打開
          </el-button>
        </el-button-group>
      </div>
      
      <!-- 右側：導出和預覽按鈕組 -->
      <div class="toolbar-right">
        <el-button-group>
          <!-- 導出代碼按鈕 -->
          <el-button size="small" @click="exportCode">
            <Code class="toolbar-icon" />
            導出代碼
          </el-button>
          <!-- 預覽頁面按鈕 -->
          <el-button size="small" @click="previewPage">
            <Eye class="toolbar-icon" />
            預覽
          </el-button>
        </el-button-group>
      </div>
    </div>

    <!-- 主工作區 -->
    <div class="workspace">
      <!-- 組件庫 -->
      <div class="sidebar-container left-sidebar" :class="{ 'collapsed': leftSidebarCollapsed }">
        <div class="sidebar-toggle left-toggle" @click="toggleLeftSidebar">
          <ChevronLeft v-if="!leftSidebarCollapsed" />
          <ChevronRight v-if="leftSidebarCollapsed" />
        </div>
        <ComponentLibrary v-show="!leftSidebarCollapsed" />
      </div>
      
      <!-- 畫布區域 -->
      <div class="canvas-container">
        <Canvas />
      </div>
      
      <!-- 屬性編輯器 -->
      <div class="sidebar-container right-sidebar" :class="{ 'collapsed': rightSidebarCollapsed }">
        <div class="sidebar-toggle right-toggle" @click="toggleRightSidebar">
          <ChevronRight v-if="!rightSidebarCollapsed" />
          <ChevronLeft v-if="rightSidebarCollapsed" />
        </div>
        <PropertyEditor v-show="!rightSidebarCollapsed" />
      </div>
    </div>

    <!-- 導出對話框 -->
    <el-dialog
      v-model="showExportDialog"
      title="導出代碼"
      width="80%"
      :show-close="true"
    >
      <div class="export-dialog">
        <div class="export-options">
          <el-radio-group v-model="exportFormat">
            <el-radio value="html">HTML</el-radio>
            <el-radio value="vue">Vue</el-radio>
            <el-radio value="react">React</el-radio>
          </el-radio-group>
        </div>
        
        <div class="code-preview">
          <el-input
            v-model="exportedCode"
            type="textarea"
            :rows="20"
            readonly
            class="code-textarea"
          />
        </div>
        
        <div class="export-actions">
          <el-button @click="copyCode">
            <Copy class="toolbar-icon" />
            複製代碼
          </el-button>
          <el-button @click="downloadCode">
            <Download class="toolbar-icon" />
            下載文件
          </el-button>
        </div>
      </div>
    </el-dialog>

    <!-- 預覽對話框 -->
    <el-dialog
      v-model="showPreviewDialog"
      title="頁面預覽"
      width="90%"
      :show-close="true"
    >
      <div class="preview-container">
        <iframe
          ref="previewFrame"
          class="preview-frame"
          :srcdoc="previewHtml"
        />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * PageBuilder.vue Script 部分
 * 
 * 主要負責：
 * 1. 應用程式狀態管理（對話框顯示、側邊欄摺疊等）
 * 2. 項目操作（新建、保存、載入）
 * 3. 代碼導出功能（HTML、Vue、React）
 * 4. 預覽功能實現
 * 5. 側邊欄摺疊控制
 * 6. 快捷鍵支援
 */

// Vue 核心功能
import { ref, computed } from 'vue'

// 應用狀態管理
import { usePageBuilderStore } from '@/stores/pageBuilder'

// 代碼生成工具
import { generateCode } from '@/utils/codeGenerator'

// 快捷鍵支援
import { useKeyboardShortcuts } from '@/utils/useKeyboardShortcuts'

// 子組件
import ComponentLibrary from '@/components/ComponentLibrary/ComponentLibrary.vue'
import Canvas from '@/components/PageBuilder/Canvas.vue'
import PropertyEditor from '@/components/PropertyEditor/PropertyEditor.vue'

// 圖標組件
import {
  Layers,      // 標題圖標
  Plus,        // 新建圖標
  Save,        // 保存圖標
  FolderOpen,  // 打開圖標
  Code,        // 代碼圖標
  Eye,         // 預覽圖標
  Copy,        // 複製圖標
  Download,    // 下載圖標
  ChevronLeft, // 左箭頭
  ChevronRight // 右箭頭
} from 'lucide-vue-next'

// Element Plus 消息提示
import { ElMessage } from 'element-plus'

// 頁面建構器狀態管理
const store = usePageBuilderStore()

// === 對話框狀態管理 ===
const showExportDialog = ref(false)     // 導出代碼對話框顯示狀態
const showPreviewDialog = ref(false)    // 預覽對話框顯示狀態
const exportFormat = ref<'html' | 'vue' | 'react'>('html')  // 導出代碼格式

// === 側邊欄摺疊狀態管理 ===
const leftSidebarCollapsed = ref(false)   // 左側組件庫摺疊狀態
const rightSidebarCollapsed = ref(false)  // 右側屬性編輯器摺疊狀態

// === 計算屬性 ===

// 根據選擇的格式生成對應的代碼
const exportedCode = computed(() => {
  return generateCode(store.components, exportFormat.value)
})

// 生成預覽用的 HTML 代碼（包含完整的 HTML 文檔結構和樣式）
const previewHtml = computed(() => {
  return generateCode(store.components, 'html', true)
})

// === 項目管理功能 ===

/**
 * 創建新項目
 * 清空當前畫布上的所有組件，開始新的項目
 */
function newProject() {
  if (confirm('確定要創建新項目嗎？當前項目將被清空。')) {
    store.clearCanvas()
    ElMessage.success('新項目已創建')
  }
}

/**
 * 保存項目
 * 將當前項目數據序列化為 JSON 格式並下載到本地
 */
function saveProject() {
  const project = store.saveProject()
  const projectData = JSON.stringify(project, null, 2)
  
  // 創建下載鏈接
  const blob = new Blob([projectData], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${project.name}.json`
  a.click()
  URL.revokeObjectURL(url)
  
  ElMessage.success('項目已保存')
}

/**
 * 載入項目
 * 打開文件選擇對話框，讀取並解析 JSON 項目文件
 */
function loadProject() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = (e) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const project = JSON.parse(e.target?.result as string)
          store.loadProject(project)
          ElMessage.success('項目已載入')
        } catch (error) {
          ElMessage.error('項目文件格式錯誤')
        }
      }
      reader.readAsText(file)
    }
  }
  input.click()
}

// 代碼導出
function exportCode() {
  showExportDialog.value = true
}

function copyCode() {
  navigator.clipboard.writeText(exportedCode.value).then(() => {
    ElMessage.success('代碼已複製到剪貼板')
  }).catch(() => {
    ElMessage.error('複製失敗')
  })
}

function downloadCode() {
  const fileExtensions = {
    html: 'html',
    vue: 'vue', 
    react: 'jsx'
  }
  
  const blob = new Blob([exportedCode.value], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `page.${fileExtensions[exportFormat.value]}`
  a.click()
  URL.revokeObjectURL(url)
  
  ElMessage.success('文件已下載')
}

// 預覽
function previewPage() {
  showPreviewDialog.value = true
  // 調試: 輸出預覽 HTML
  console.log('=== 預覽 HTML ===')
  console.log(previewHtml.value)
  console.log('================')
}

// 側邊欄切換
function toggleLeftSidebar() {
  leftSidebarCollapsed.value = !leftSidebarCollapsed.value
}

function toggleRightSidebar() {
  rightSidebarCollapsed.value = !rightSidebarCollapsed.value
}

// 初始化
store.init()

// 啟用快捷鍵
useKeyboardShortcuts()
</script>

<style scoped>
.page-builder {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
}

.main-toolbar {
  height: 60px;
  background: white;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}

.toolbar-left,
.toolbar-center,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.app-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-icon {
  width: 24px;
  height: 24px;
  color: #409eff;
}

.toolbar-icon {
  width: 16px;
  height: 16px;
  margin-right: 6px;
}

.workspace {
  flex: 1;
  display: flex;
  height: calc(100vh - 60px);
  min-width: 0; /* 重要：允許flex容器正確縮小 */
  overflow: hidden; /* 防止內容溢出 */
}

.sidebar-container {
  position: relative;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.sidebar-container.collapsed {
  width: 40px !important;
}

.sidebar-toggle {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 40px;
  background: #409eff;
  color: white;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all 0.2s;
}

.sidebar-toggle:hover {
  background: #337ecc;
}

.left-toggle {
  right: -20px;
}

.right-toggle {
  left: -20px;
  border-radius: 4px 0 0 4px;
}

.canvas-container {
  flex: 1;
  min-width: 0;
  background: #f5f7fa;
}

.export-dialog {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.export-options {
  padding: 16px;
  background: #f8f9fa;
  border-radius: 6px;
}

.code-preview {
  flex: 1;
}

.code-textarea {
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 13px;
}

.export-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.preview-container {
  height: 70vh;
}

.preview-frame {
  width: 100%;
  height: 100%;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
}
</style>