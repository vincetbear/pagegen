<!--
  屬性編輯器元件
  ================
  負責顯示和編輯當前選中元件的屬性和樣式
  
  主要功能：
  - 顯示元件基本資訊（名稱、類型、ID）
  - 提供各種類型屬性的編輯介面（文字、數字、布林值、顏色、選項等）
  - 支援 CSS 樣式的可視化編輯
  - 即時反映屬性變更到畫布中的元件
  - 支援元件 ID 的修改和驗證
  
  使用 Element Plus 組件提供豐富的輸入控制項
  與 PageBuilder Store 雙向綁定，確保資料同步
  
  @author AI Assistant
  @version 1.0
  @since 2024
-->
<template>
  <div class="property-editor">
    <div class="editor-header">
      <h3>屬性編輯器</h3>
    </div>

    <div v-if="!selectedComponent" class="no-selection">
      <Settings class="no-selection-icon" />
      <p>選擇一個組件來編輯其屬性</p>
    </div>

    <div v-else class="property-content">
      <div class="component-info">
        <h4>{{ selectedComponent.name }}</h4>
        <p class="component-type">{{ selectedComponent.type }}</p>
        
        <!-- 組件 ID 編輯 -->
        <div class="component-id-edit">
          <label class="property-label">組件 ID</label>
          <el-input
            :model-value="selectedComponent.id"
            @input="updateComponentId"
            size="small"
            placeholder="輸入組件唯一ID"
            clearable
          />
          <p class="id-hint">用於HTML的id屬性和CSS選擇器</p>
        </div>
      </div>

      <!-- 屬性編輯 -->
      <div class="property-section">
        <h5>屬性</h5>
        <div
          v-for="property in selectedComponent.properties"
          :key="property.name"
          class="property-item"
        >
          <label class="property-label">{{ property.name }}</label>
          
          <!-- 標籤for屬性特殊處理 -->
          <el-input
            v-if="selectedComponent.type === 'label' && property.name === 'for'"
            :model-value="property.value"
            @input="updateProperty(property.name, $event)"
            size="small"
            placeholder="輸入要關聯的表單元素ID"
          />
          
          <!-- 字串輸入 -->
          <el-input
            v-else-if="property.type === 'string' && !(selectedComponent.type === 'el-table' && property.name === 'data')"
            :model-value="property.value"
            @input="updateProperty(property.name, $event)"
            size="small"
          />
          
          <!-- 表格數據編輯 -->
          <el-input
            v-else-if="selectedComponent.type === 'el-table' && property.name === 'data'"
            :model-value="property.value"
            @input="updateProperty(property.name, $event)"
            type="textarea"
            :rows="4"
            size="small"
            placeholder="請輸入JSON格式的表格數據，例如：[{&quot;name&quot;:&quot;張三&quot;,&quot;address&quot;:&quot;台北市&quot;}]"
          />
          
          <!-- 數字輸入 -->
          <el-input-number
            v-else-if="property.type === 'number'"
            :model-value="property.value"
            @change="updateProperty(property.name, $event)"
            size="small"
            style="width: 100%"
          />
          
          <!-- 布林值切換 -->
          <el-switch
            v-else-if="property.type === 'boolean'"
            :model-value="property.value"
            @change="updateProperty(property.name, $event)"
            size="small"
          />
          
          <!-- 顏色選擇 -->
          <el-color-picker
            v-else-if="property.type === 'color'"
            :model-value="property.value"
            @change="updateProperty(property.name, $event)"
            size="small"
          />
          
          <!-- 下拉選擇 -->
          <el-select
            v-else-if="property.type === 'select'"
            :model-value="property.value"
            @change="updateProperty(property.name, $event)"
            size="small"
            style="width: 100%"
          >
            <el-option
              v-for="option in property.options"
              :key="option"
              :label="option"
              :value="option"
            />
          </el-select>
          
          <!-- 範圍滑桿 -->
          <div v-else-if="property.type === 'range'" class="range-input">
            <el-slider
              :model-value="property.value"
              @change="updateProperty(property.name, $event)"
              :min="property.min || 0"
              :max="property.max || 100"
              :step="property.step || 1"
              size="small"
            />
            <span class="range-value">{{ property.value }}</span>
          </div>
        </div>
      </div>

      <!-- 樣式編輯 -->
      <div class="property-section">
        <h5>樣式</h5>
        <div class="style-grid">
          <!-- 常用樣式 -->
          <div class="style-item">
            <label class="property-label">寬度</label>
            <el-input
              :model-value="selectedComponent.styles.width || ''"
              @input="updateStyle('width', $event)"
              placeholder="auto"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">高度</label>
            <el-input
              :model-value="selectedComponent.styles.height || ''"
              @input="updateStyle('height', $event)"
              placeholder="auto"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">邊距</label>
            <el-input
              :model-value="selectedComponent.styles.margin || ''"
              @input="updateStyle('margin', $event)"
              placeholder="0"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">內距</label>
            <el-input
              :model-value="selectedComponent.styles.padding || ''"
              @input="updateStyle('padding', $event)"
              placeholder="0"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">背景色</label>
            <el-color-picker
              :model-value="selectedComponent.styles.backgroundColor || ''"
              @change="updateStyle('backgroundColor', $event)"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">文字顏色</label>
            <el-color-picker
              :model-value="selectedComponent.styles.color || ''"
              @change="updateStyle('color', $event)"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">字體大小</label>
            <el-input
              :model-value="selectedComponent.styles.fontSize || ''"
              @input="updateStyle('fontSize', $event)"
              placeholder="14px"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">邊框</label>
            <el-input
              :model-value="selectedComponent.styles.border || ''"
              @input="updateStyle('border', $event)"
              placeholder="none"
              size="small"
            />
          </div>
          
          <div class="style-item">
            <label class="property-label">圓角</label>
            <el-input
              :model-value="selectedComponent.styles.borderRadius || ''"
              @input="updateStyle('borderRadius', $event)"
              placeholder="0"
              size="small"
            />
          </div>
        </div>
      </div>

      <!-- 刪除組件 -->
      <div class="property-section">
        <el-button
          type="danger"
          size="small"
          @click="deleteComponent"
          style="width: 100%"
        >
          <Trash2 class="button-icon" />
          刪除組件
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { usePageBuilderStore } from '@/stores/pageBuilder'
import { Settings, Trash2 } from 'lucide-vue-next'
import { ElMessage } from 'element-plus'

const store = usePageBuilderStore()

const selectedComponent = computed(() => store.selectedComponent)

function updateProperty(propertyName: string, value: any) {
  if (selectedComponent.value) {
    store.updateComponentProperty(selectedComponent.value.id, propertyName, value)
  }
}

function updateStyle(styleName: string, value: any) {
  if (selectedComponent.value) {
    store.updateComponentStyle(selectedComponent.value.id, styleName, value)
  }
}

function updateComponentId(newId: string) {
  if (selectedComponent.value) {
    try {
      store.updateComponentId(selectedComponent.value.id, newId)
      ElMessage.success('組件 ID 已更新')
    } catch (error) {
      // 顯示錯誤提示
      const errorMessage = error instanceof Error ? error.message : 'ID 更新失敗'
      ElMessage.error(errorMessage)
    }
  }
}

function deleteComponent() {
  if (selectedComponent.value) {
    store.removeComponent(selectedComponent.value.id)
  }
}
</script>

<style scoped>
.property-editor {
  width: 300px;
  height: 100%;
  background: white;
  border-left: 1px solid #e4e7ed;
  overflow-y: auto;
}

.editor-header {
  padding: 16px;
  border-bottom: 1px solid #e4e7ed;
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

.editor-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.no-selection {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
  color: #909399;
}

.no-selection-icon {
  width: 48px;
  height: 48px;
  color: #c0c4cc;
  margin-bottom: 16px;
}

.no-selection p {
  margin: 0;
  font-size: 14px;
}

.property-content {
  padding: 16px;
}

.component-info {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e4e7ed;
}

.component-info h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.component-type {
  margin: 0;
  font-size: 12px;
  color: #909399;
  background: #f0f9ff;
  padding: 2px 8px;
  border-radius: 12px;
  display: inline-block;
}

.component-id-edit {
  margin-top: 16px;
}

.id-hint {
  margin: 4px 0 0 0;
  font-size: 11px;
  color: #909399;
  line-height: 1.4;
}

.property-section {
  margin-bottom: 24px;
}

.property-section h5 {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 8px;
}

.property-item {
  margin-bottom: 16px;
}

.style-item {
  margin-bottom: 12px;
}

.property-label {
  display: block;
  margin-bottom: 6px;
  font-size: 12px;
  color: #606266;
  font-weight: 500;
}

.range-input {
  display: flex;
  align-items: center;
  gap: 12px;
}

.range-input .el-slider {
  flex: 1;
}

.range-value {
  font-size: 12px;
  color: #909399;
  min-width: 40px;
  text-align: right;
}

.style-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.button-icon {
  width: 16px;
  height: 16px;
  margin-right: 6px;
}
</style>