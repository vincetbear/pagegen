<!--
  元件庫元件
  ============
  提供所有可用元件的瀏覽和選擇介面
  
  主要功能：
  - 分類顯示所有可用的頁面元件
  - 提供搜尋功能快速找到需要的元件
  - 支援拖拽操作將元件加入到畫布
  - 顯示元件圖示、名稱和分類資訊
  - 支援響應式布局，適應不同螢幕尺寸
  
  元件分類包括：
  - Layout: 佈局元件（容器、行、列）
  - Basic: 基礎元件（按鈕、文字等）
  - Form: 表單元件（輸入框、選擇器等）
  - Display: 顯示元件（表格、卡片等）
  - Navigation: 導航元件（選單、分頁等）
  
  @author AI Assistant
  @version 1.0
  @since 2024
-->
<template>
  <div class="component-library">
    <div class="library-header">
      <h3>組件庫</h3>
      <el-input
        v-model="searchKeyword"
        placeholder="搜尋組件..."
        clearable
        class="search-input"
      >
        <template #prefix>
          <Search />
        </template>
      </el-input>
    </div>

    <div class="library-content">
      <div v-for="category in categories" :key="category" class="category">
        <h4 class="category-title">
          {{ categoryNames[category] }}
        </h4>
        <div class="components-grid">
          <div
            v-for="component in getComponentsByCategory(category)"
            :key="component.type"
            class="component-item"
            draggable="true"
            @dragstart="onDragStart($event, component)"
            @click="addComponent(component)"
          >
            <component :is="getIcon(component.icon)" class="component-icon" />
            <span class="component-name">{{ component.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePageBuilderStore } from '@/stores/pageBuilder'
import { allComponents } from '@/utils/componentDefinitions'
import type { ComponentDefinition } from '@/types'
import {
  Search,
  Box,
  Columns,
  RectangleVertical,
  MousePointer,
  Type,
  CreditCard,
  AlignLeft,
  Image,
  Maximize,
  Menu,
  Monitor,
  AlertTriangle,
  ChevronRight,
  Edit,
  Hash,
  ChevronDown,
  FileText,
  Check,
  Circle,
  ToggleLeft,
  SlidersHorizontal,
  Star,
  Palette,
  Calendar,
  Clock,
  Upload,
  Table,
  Tag,
  BarChart,
  User,
  Award,
  FileX,
  Link,
  Move,
  Minus,
  TreePine,
  ArrowLeftRight,
  Folder,
  MoreHorizontal,
  Pin,
  Images,
  List,
  PanelRight,
  MessageSquare,
  MessageCircle,
  Info,
  HelpCircle,
  Bell,
  TrendingUp,
  Anchor,
  ArrowLeft,
  ScrollText,
  Heading1,
  Heading2,
  Heading3,
  Smartphone,
  Tablet,
  MonitorSpeaker,
  Tv,
  AlignJustify,
  Square,
  RectangleHorizontal
} from 'lucide-vue-next'

const store = usePageBuilderStore()
const searchKeyword = ref('')

const categoryNames = {
  layout: '佈局',
  basic: '基礎',
  form: '表單',
  data: '數據',
  navigation: '導航',
  feedback: '反饋',
  others: '其他'
}

const categories = ['layout', 'basic', 'form', 'data', 'navigation', 'feedback', 'others'] as const

const filteredComponents = computed(() => {
  if (!searchKeyword.value) return allComponents
  return allComponents.filter(component =>
    component.name.toLowerCase().includes(searchKeyword.value.toLowerCase()) ||
    component.type.toLowerCase().includes(searchKeyword.value.toLowerCase())
  )
})

function getComponentsByCategory(category: string) {
  return filteredComponents.value.filter(component => component.category === category)
}

function getIcon(iconName: string) {
  const iconMap: Record<string, any> = {
    Box,
    Columns,
    RectangleVertical,
    MousePointer,
    Type,
    CreditCard,
    AlignLeft,
    Image,
    Maximize,
    Edit,
    Hash,
    ChevronDown,
    Check,
    Circle,
    ToggleLeft,
    SlidersHorizontal,
    Star,
    Palette,
    Calendar,
    Clock,
    Upload,
    Table,
    Tag,
    FileText,
    BarChart,
    User,
    Award,
    FileX,
    Link,
    Move,
    Minus,
    TreePine,
    ArrowLeftRight,
    Folder,
    MoreHorizontal,
    Pin,
    Images,
    List,
    PanelRight,
    MessageSquare,
    MessageCircle,
    Info,
    HelpCircle,
    Bell,
    TrendingUp,
    Anchor,
    ArrowLeft,
    ScrollText,
    Heading1,
    Heading2,
    Heading3,
    Menu,
    Monitor,
    AlertTriangle,
    ChevronRight,
    Smartphone,
    Tablet,
    MonitorSpeaker,
    Tv,
    AlignJustify,
    Square,
    RectangleHorizontal
  }
  return iconMap[iconName] || Box
}

function onDragStart(event: DragEvent, component: ComponentDefinition) {
  if (event.dataTransfer) {
    event.dataTransfer.setData('application/json', JSON.stringify(component))
    event.dataTransfer.effectAllowed = 'copy'
  }
}

function addComponent(component: ComponentDefinition) {
  store.addComponent(component)
}
</script>

<style scoped>
.component-library {
  width: 300px;
  height: 100%;
  background: white;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.library-header {
  padding: 16px;
  border-bottom: 1px solid #e4e7ed;
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

.library-header h3 {
  margin: 0 0 12px 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.search-input {
  width: 100%;
}

.library-content {
  padding: 16px;
  flex: 1;
  overflow-y: auto;
}

.category {
  margin-bottom: 24px;
}

.category-title {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 8px;
}

.components-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.component-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  cursor: move;
  transition: all 0.2s;
  background: white;
}

.component-item:hover {
  border-color: #409eff;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.1);
  transform: translateY(-1px);
}

.component-icon {
  width: 24px;
  height: 24px;
  color: #409eff;
  margin-bottom: 6px;
}

.component-name {
  font-size: 12px;
  color: #303133;
  text-align: center;
  line-height: 1.2;
}
</style>