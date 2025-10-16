<!--
  Canvas.vue - 設計畫布組件
  
  這是頁面建構器的核心畫布區域，負責：
  1. 提供可視化的設計工作區
  2. 處理組件的拖拽放置操作
  3. 響應式視窗模式切換（桌面/平板/手機）
  4. 畫布工具列功能（撤銷/重做、清空、測試、預設布局）
  5. HTML 編輯器整合
  6. 空狀態顯示和引導
  
  主要功能：
  - 拖拽支援：接收從組件庫拖拽的組件
  - 視窗預覽：模擬不同裝置的顯示效果
  - 操作歷史：撤銷和重做功能
  - 快速操作：提供測試組件和預設布局的快速添加
-->
<template>
  <div class="canvas-container">
    <!-- 畫布工具列：包含操作按鈕和視窗模式切換 -->
    <div class="canvas-toolbar">
      <!-- 左側：歷史操作和功能按鈕 -->
      <div class="toolbar-left">
        <!-- 撤銷/重做按鈕組 -->
        <el-button-group>
          <el-button
            :disabled="!store.canUndo"
            @click="store.undo()"
            size="small"
          >
            <Undo2 class="toolbar-icon" />
          </el-button>
          <el-button
            :disabled="!store.canRedo"
            @click="store.redo()"
            size="small"
          >
            <Redo2 class="toolbar-icon" />
          </el-button>
        </el-button-group>
        <!-- 清空畫布按鈕 -->
        <el-button size="small" @click="store.clearCanvas()">
          <Trash2 class="toolbar-icon" />
          清空
        </el-button>
        <!-- 添加測試組件按鈕 -->
        <el-button size="small" @click="addTestComponents">
          <Box class="toolbar-icon" />
          測試
        </el-button>
        <!-- 添加預設 Bootstrap 布局按鈕 -->
        <el-button size="small" @click="addDefaultLayout" type="success">
          <Grid3x3 class="toolbar-icon" />
          預設布局
        </el-button>
        <!-- HTML 編輯器按鈕 -->
        <el-button size="small" @click="showHtmlEditor = true" type="info">
          <Code class="toolbar-icon" />
          編輯 HTML
        </el-button>
      </div>
      
      <div class="toolbar-right">
        <el-button-group>
          <el-button
            :type="viewMode === 'desktop' ? 'primary' : 'default'"
            size="small"
            @click="viewMode = 'desktop'"
          >
            <Monitor class="toolbar-icon" />
          </el-button>
          <el-button
            :type="viewMode === 'tablet' ? 'primary' : 'default'"
            size="small"
            @click="viewMode = 'tablet'"
          >
            <Tablet class="toolbar-icon" />
          </el-button>
          <el-button
            :type="viewMode === 'mobile' ? 'primary' : 'default'"
            size="small"
            @click="viewMode = 'mobile'"
          >
            <Smartphone class="toolbar-icon" />
          </el-button>
        </el-button-group>
      </div>
    </div>

    <div class="canvas-workspace">
      <div
        :class="[
          'canvas',
          `canvas-${viewMode}`,
          { 'canvas-empty': store.components.length === 0 }
        ]"
        @drop="onDrop"
        @dragover="onDragOver"
        @click="store.selectComponent(null)"
      >
        <div v-if="store.components.length === 0" class="empty-state">
          <Box class="empty-icon" />
          <p>從左側組件庫拖拉組件到這裡開始設計</p>
        </div>
        
        <div
          v-else
          class="canvas-content"
        >
          <ComponentRenderer
            v-for="component in store.components"
            :key="component.id"
            :component="component"
            @select="store.selectComponent"
            @delete="store.removeComponent"
          />
        </div>
      </div>
    </div>
    
    <!-- HTML 編輯器對話框 -->
    <HtmlEditor 
      v-model="showHtmlEditor"
      @apply="handleHtmlApply"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * Canvas.vue Script 部分
 * 
 * 主要功能：
 * 1. 畫布視窗模式管理（桌面/平板/手機）
 * 2. 拖拽事件處理
 * 3. 快速添加測試組件和預設布局
 * 4. HTML 編輯器整合
 * 5. 空狀態處理
 */

// Vue 核心功能
import { ref } from 'vue'

// 狀態管理和類型定義
import { usePageBuilderStore } from '@/stores/pageBuilder'
import type { ComponentDefinition } from '@/types'

// 子組件
import ComponentRenderer from '@/components/PageBuilder/ComponentRenderer.vue'
import HtmlEditor from '@/components/HtmlEditor/HtmlEditor.vue'

// 圖標組件
import {
  Undo2,       // 撤銷圖標
  Redo2,       // 重做圖標
  Trash2,      // 刪除圖標
  Monitor,     // 桌面視窗圖標
  Tablet,      // 平板視窗圖標
  Smartphone,  // 手機視窗圖標
  Box,         // 測試組件圖標
  Code,        // 代碼編輯圖標
  Grid3x3      // 網格布局圖標
} from 'lucide-vue-next'

// 頁面建構器狀態管理
const store = usePageBuilderStore()

// === 畫布狀態管理 ===
const viewMode = ref<'desktop' | 'tablet' | 'mobile'>('desktop')  // 當前視窗模式
const showHtmlEditor = ref(false)  // HTML 編輯器顯示狀態

// === 拖拽事件處理 ===

/**
 * 處理拖拽懸停事件
 * 允許在畫布上放置組件
 */
function onDragOver(event: DragEvent) {
  event.preventDefault()
  event.dataTransfer!.dropEffect = 'copy'
}

/**
 * 處理組件放置事件
 * 從組件庫拖拽組件到畫布時觸發
 */
function onDrop(event: DragEvent) {
  event.preventDefault()
  event.stopPropagation()
  
  try {
    const componentData = event.dataTransfer?.getData('application/json')
    if (componentData) {
      const componentDef: ComponentDefinition = JSON.parse(componentData)
      store.addComponent(componentDef)
    }
  } catch (error) {
    console.error('Failed to parse dropped component:', error)
  }
}

// === 快速添加功能 ===

/**
 * 添加測試組件
 * 測試水平標籤佈局：先添加標籤再添加輸入框
 */
function addTestComponents() {
  // 清空現有組件
  store.clearCanvas()
  
  // 添加表單標籤（水平佈局）
  const labelDef: ComponentDefinition = {
    type: 'field-label',
    name: '表單標籤',
    icon: 'Type',
    category: 'form',
    tag: 'span',
    defaultProperties: [
      { name: 'text', type: 'string', value: '姓名：' },
      { name: 'required', type: 'boolean', value: true },
      { name: 'display', type: 'select', value: 'inline-block', options: ['block', 'inline-block', 'inline'] },
      { name: 'textAlign', type: 'select', value: 'left', options: ['left', 'center', 'right'] },
      { name: 'fontSize', type: 'string', value: '14px' },
      { name: 'fontWeight', type: 'select', value: '500', options: ['normal', 'bold', '500', '600'] },
      { name: 'color', type: 'color', value: '#606266' },
      { name: 'marginBottom', type: 'string', value: '0px' },
      { name: 'marginRight', type: 'string', value: '10px' },
      { name: 'minWidth', type: 'string', value: '80px' },
      { name: 'verticalAlign', type: 'select', value: 'middle', options: ['top', 'middle', 'bottom', 'baseline'] }
    ],
    defaultStyles: { 
      display: 'inline-block',
      fontSize: '14px',
      color: '#606266',
      fontWeight: '500',
      marginRight: '10px',
      minWidth: '80px',
      verticalAlign: 'middle'
    }
  }
  
  // 添加輸入框
  const inputDef: ComponentDefinition = {
    type: 'el-input',
    name: '輸入框',
    icon: 'Type',
    category: 'form',
    tag: 'el-input',
    defaultProperties: [
      { name: 'placeholder', type: 'string', value: '請輸入姓名' },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'clearable', type: 'boolean', value: true },
      { name: 'disabled', type: 'boolean', value: false }
    ],
    defaultStyles: {
      width: '200px',
      marginLeft: '0px'
    }
  }
  
  // 先後添加這兩個組件
  store.addComponent(labelDef)
  store.addComponent(inputDef)
}

/**
 * 添加預設 Bootstrap 布局
 * 創建一個包含三列的標準 Bootstrap Grid 布局
 * 結構：Container > Row > 3 x Column
 */
function addDefaultLayout() {
  // 創建 Bootstrap Container 組件
  const containerDef: ComponentDefinition = {
    type: 'container',
    name: 'Bootstrap 容器',
    icon: 'Box',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [{ name: 'fluid', type: 'boolean', value: false }],
    defaultStyles: {
      padding: '15px',
      minHeight: '100px',
      border: '2px dashed #ddd'
    },
    template: '<div class="container text-center">{{children}}</div>'
  }
  
  // 添加容器
  store.addComponent(containerDef)
  
  // 獲取剛添加的容器
  const container = store.components[store.components.length - 1]
  if (!container || !container.children) return
  
  // 創建 Row 組件
  const rowDef: ComponentDefinition = {
    type: 'row',
    name: 'Bootstrap 行',
    icon: 'Columns',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'gutters', type: 'boolean', value: true },
      { name: 'justify', type: 'select', value: '', options: ['', 'start', 'center', 'end', 'around', 'between', 'evenly'] },
      { name: 'align', type: 'select', value: '', options: ['', 'start', 'center', 'end', 'stretch', 'baseline'] }
    ],
    defaultStyles: {
      minHeight: '60px',
      border: '1px dashed #007bff',
      margin: '5px 0'
    },
    template: '<div class="row">{{children}}</div>'
  }
  
  // 添加 Row 到容器中
  store.addComponent(rowDef, container.id)
  
  // 獲取剛添加的 Row
  const row = container.children[container.children.length - 1]
  if (!row || !row.children) return
  
  // 創建三個 Column 組件
  const colDef: ComponentDefinition = {
    type: 'col',
    name: 'Bootstrap 列',
    icon: 'RectangleVertical',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'size', type: 'select', value: 'auto', options: ['auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    template: '<div class="col">{{children}}</div>'
  }
  
  // 添加三個空的 Column
  for (let i = 0; i < 3; i++) {
    store.addComponent(colDef, row.id)
  }
}

/**
 * 處理 HTML 編輯器應用事件
 * 將編輯後的 HTML 代碼應用到畫布上
 * @param html 要應用的 HTML 代碼
 */
function handleHtmlApply(html: string) {
  try {
    const success = store.applyHtml(html)
    if (success) {
      showHtmlEditor.value = false
      alert('HTML 已成功套用！可以繼續拖拉其他組件。')
    } else {
      alert('套用 HTML 時發生錯誤')
    }
  } catch (error) {
    console.error('Failed to apply HTML:', error)
    alert('套用 HTML 時發生錯誤')
  }
}
</script>

<style scoped>
.canvas-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
  height: 100%;
}

.canvas-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}

.toolbar-left,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toolbar-icon {
  width: 16px;
  height: 16px;
}

.canvas-workspace {
  flex: 1;
  padding: 20px;
  padding-top: 50px; /* 增加頂部 padding 以容納第一個元件的控制工具列 */
  overflow: auto;
  display: flex;
  justify-content: flex-start; /* 改為左對齊，讓畫布能充分利用寬度 */
  min-width: 0; /* 重要：允許flex項目縮小 */
}

.canvas {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  transition: all 0.3s ease;
  padding: 40px 20px 20px 20px; /* 增加頂部內邊距以容納第一個元件的控制工具列 */
}

.canvas-desktop {
  width: 100%;
  max-width: none; /* 移除最大寬度限制，讓畫布可以充分利用可用空間 */
  min-width: 800px; /* 設定最小寬度確保 Bootstrap Grid 有足夠空間 */
  min-height: 800px;
  overflow-x: auto; /* 處理內容橫向溢出 */
}

.canvas-tablet {
  width: 768px;
  min-height: 1024px;
}

.canvas-mobile {
  width: 375px;
  min-height: 667px;
}

.canvas-empty {
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-state {
  text-align: center;
  color: #909399;
}

.empty-icon {
  width: 64px;
  height: 64px;
  color: #c0c4cc;
  margin: 0 auto 16px;
}

.empty-state p {
  margin: 0;
  font-size: 16px;
}

.canvas-content {
  min-height: 100%;
  width: 100%;
  /* 移除 padding，讓 Bootstrap Container 組件能正確控制間距 */
  /* 支持 inline-block 元素的水平排列 */
  line-height: 1.5;
  font-size: 0; /* 移除 inline-block 元素間的空白間隙 */
}

/* 恢復內部元素的字體大小 */
.canvas-content > .component-wrapper {
  font-size: 14px;
}

/* 確保 inline-block 元素能正確顯示 */
.canvas-content > .component-wrapper.field-label,
.canvas-content > .component-wrapper.form-element {
  margin-right: 0;
  margin-bottom: 0;
}
</style>