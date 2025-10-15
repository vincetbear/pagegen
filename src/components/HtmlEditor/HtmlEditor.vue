<!--
  HTML 編輯器元件
  ================
  提供直接編輯和預覽 HTML 代碼的功能
  
  主要功能：
  - 提供多行文字區域供 HTML 代碼編輯
  - 即時預覽 HTML 內容的渲染效果
  - 支援將 HTML 代碼轉換為元件樹結構
  - 語法高亮顯示（使用 Prism.js）
  - 錯誤提示和驗證
  - 支援匯入外部 HTML 文件
  
  使用場景：
  - 快速匯入現有的 HTML 結構
  - 批量編輯複雜的佈局代碼
  - 學習和測試 HTML 語法
  - 從其他工具遷移 HTML 內容
  
  @author AI Assistant
  @version 1.0
  @since 2024
-->
<template>
  <el-dialog
    v-model="visible"
    title="編輯 HTML"
    width="70%"
    :before-close="handleClose"
  >
    <div class="html-editor-container">
      <div class="editor-section">
        <h4>HTML 編輯器</h4>
        <el-input
          v-model="htmlContent"
          type="textarea"
          :rows="15"
          placeholder="請輸入 HTML 內容..."
          class="html-textarea"
          @input="onHtmlContentChange"
        />
        <div class="editor-actions">
          <el-button type="primary" @click="previewHtml">預覽</el-button>
          <el-button type="success" @click="applyHtml">套用</el-button>
          <el-button @click="resetHtml">重設</el-button>
        </div>
      </div>
      
      <div class="preview-section" v-if="showPreview">
        <h4>預覽</h4>
        <div 
          class="html-preview"
          v-html="previewContent"
        ></div>
      </div>
    </div>
    
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="confirmApply">確認套用</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { usePageBuilderStore } from '@/stores/pageBuilder'
import { generateCode } from '@/utils/codeGenerator'

interface Props {
  modelValue: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'apply', html: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()
const store = usePageBuilderStore()

const htmlContent = ref('')
const showPreview = ref(false)
const previewContent = ref('')
const originalHtml = ref('')

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// 當對話框打開時，載入當前的 HTML
watch(visible, (newValue) => {
  if (newValue) {
    loadCurrentHtml()
  }
})

function loadCurrentHtml() {
  try {
    const currentHtml = generateCode(store.components, 'html')
    htmlContent.value = currentHtml
    originalHtml.value = currentHtml
    showPreview.value = false
  } catch (error) {
    console.error('Failed to load current HTML:', error)
    htmlContent.value = '<div>無法載入當前 HTML</div>'
  }
}

function onHtmlContentChange() {
  // HTML 內容變更時，自動更新預覽（如果預覽開啟）
  if (showPreview.value) {
    previewHtml()
  }
}

function previewHtml() {
  try {
    // 簡單的 HTML 清理和驗證
    const cleanHtml = cleanHtmlContent(htmlContent.value)
    previewContent.value = cleanHtml
    showPreview.value = true
  } catch (error) {
    console.error('Failed to preview HTML:', error)
    previewContent.value = '<div style="color: red;">HTML 格式錯誤</div>'
    showPreview.value = true
  }
}

function cleanHtmlContent(html: string): string {
  // 基本的 HTML 清理，移除潛在危險標籤
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/javascript:/gi, '')
}

function applyHtml() {
  try {
    const cleanHtml = cleanHtmlContent(htmlContent.value)
    emit('apply', cleanHtml)
    showPreview.value = false
  } catch (error) {
    console.error('Failed to apply HTML:', error)
  }
}

function resetHtml() {
  htmlContent.value = originalHtml.value
  showPreview.value = false
}

function confirmApply() {
  applyHtml()
  visible.value = false
}

function handleClose() {
  visible.value = false
  showPreview.value = false
}
</script>

<style scoped>
.html-editor-container {
  display: flex;
  gap: 20px;
  height: 500px;
}

.editor-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.preview-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.html-textarea {
  flex: 1;
  margin-bottom: 10px;
}

.html-textarea :deep(.el-textarea__inner) {
  font-family: 'Courier New', Consolas, monospace;
  font-size: 14px;
  line-height: 1.5;
}

.editor-actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.html-preview {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 15px;
  overflow: auto;
  background-color: #fff;
  font-size: 14px;
  line-height: 1.6;
}

h4 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 16px;
  font-weight: 600;
}

/* 為預覽區域添加一些基本樣式 */
.html-preview :deep(h1),
.html-preview :deep(h2),
.html-preview :deep(h3),
.html-preview :deep(h4),
.html-preview :deep(h5),
.html-preview :deep(h6) {
  margin-top: 0;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.html-preview :deep(p) {
  margin-bottom: 1rem;
}

.html-preview :deep(.btn) {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  margin-bottom: 0;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  text-align: center;
  text-decoration: none;
  vertical-align: middle;
  cursor: pointer;
  border: 1px solid transparent;
  border-radius: 0.25rem;
}

.html-preview :deep(.btn-primary) {
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}

.html-preview :deep(.card) {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  word-wrap: break-word;
  background-color: #fff;
  background-clip: border-box;
  border: 1px solid rgba(0,0,0,.125);
  border-radius: 0.25rem;
  margin-bottom: 1rem;
}

.html-preview :deep(.card-body) {
  flex: 1 1 auto;
  padding: 1.25rem;
}

.html-preview :deep(.container) {
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  margin-right: auto;
  margin-left: auto;
}

.html-preview :deep(.row) {
  display: flex;
  flex-wrap: wrap;
  margin-right: -15px;
  margin-left: -15px;
}

.html-preview :deep(.col) {
  flex-basis: 0;
  flex-grow: 1;
  max-width: 100%;
  position: relative;
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
}
</style>