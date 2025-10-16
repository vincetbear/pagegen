<!--
  ComponentRenderer.vue - 組件渲染器
  
  這是頁面建構器的核心組件，負責遞歸渲染所有類型的組件。
  
  主要功能：
  1. 動態組件渲染：根據組件類型動態選擇合適的 HTML 標籤或 Vue 組件
  2. 樣式應用：處理組件的內聯樣式和 CSS 類別
  3. 屬性綁定：將組件屬性正確綁定到渲染的元素
  4. 拖拽支持：處理組件的拖拽和放置邏輯
  5. 選擇和編輯：支持組件的選中、懸停和刪除操作
  6. Bootstrap Grid 特殊處理：為 Grid 系統提供特殊的容器邏輯
  7. 遞歸渲染：支援巢狀組件的渲染
  
  組件類型支援：
  - Bootstrap Grid 系統 (Container, Row, Column)
  - Element Plus UI 組件
  - HTML 標籤組件 (h1, p, span, label 等)
  - 自定義布局組件 (Card, Navbar, Alert 等)
-->
<template>
  <!-- 組件包裝器：提供選中、懸停狀態和交互功能 -->
  <div
    :class="[
      'component-wrapper',
      { 'selected': isSelected, 'hover': isHovered },
      { 'bootstrap-grid': isBootstrapGridComponent },
      { 'bootstrap-column': isBootstrapColumnComponent },
      { 'field-label': component.type === 'field-label' },
      { 'form-element': isFormElement }
    ]"
    :style="getWrapperStyles()"
    @click.stop="$emit('select', component.id)"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- 組件控制工具列：在選中或懸停時顯示組件名稱和操作按鈕 -->
    <div v-if="isSelected || isHovered" class="component-controls">
      <!-- 顯示組件名稱 -->
      <span class="component-label">{{ component.name }}</span>
      <!-- 控制按鈕區域 -->
      <div class="control-buttons">
        <!-- 刪除組件按鈕 -->
        <el-button
          size="small"
          type="danger"
          text
          @click.stop="$emit('delete', component.id)"
        >
          <X class="control-icon" />
        </el-button>
      </div>
    </div>

    <!-- 特殊處理表格組件 -->
    <template v-if="component.type === 'el-table'">
      <div class="table-wrapper">
        <el-table
          v-bind="componentProps"
          :style="componentStyles"
        >
          <el-table-column
            v-for="(column, index) in getTableColumns()"
            :key="index"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
          />
        </el-table>
      </div>
    </template>
    
    <!-- 渲染其他組件 -->
    <template v-else>
      <component
        :is="getComponentTag()"
        v-bind="componentProps"
        :style="componentStyles"
      >
      <!-- 處理組件內容 -->
      <template v-if="component.type === 'card'">
        <div v-if="getProperty('showHeader') && getProperty('header')" class="card-header">
          {{ getProperty('header') }}
        </div>
        <div 
          class="card-body drop-zone"
          @drop="(e) => onDropChild(e, component.id)"
          @dragover.prevent="(e) => onDragOverChild(e, component.id)"
          @dragleave="onDragLeave"
        >
          <ComponentRenderer
            v-for="childComponent in component.children"
            :key="childComponent.id"
            :component="childComponent"
            @select="$emit('select', $event)"
            @delete="$emit('delete', $event)"
          />
          <div v-if="!component.children?.length" class="drop-placeholder">
            拖拉組件到這裡
          </div>
        </div>
        <div v-if="getProperty('showFooter') && getProperty('footer')" class="card-footer">
          {{ getProperty('footer') }}
        </div>
      </template>
      
      <template v-else-if="component.type === 'navbar'">
        <div class="container-fluid">
          <span class="navbar-brand">{{ getProperty('brand') || '品牌名稱' }}</span>
          <div class="navbar-nav">
            <ComponentRenderer
              v-for="childComponent in component.children"
              :key="childComponent.id"
              :component="childComponent"
              @select="$emit('select', $event)"
              @delete="$emit('delete', $event)"
            />
          </div>
        </div>
      </template>
      
      <template v-else-if="component.type === 'jumbotron'">
        <div class="container">
          <h1 class="display-4">{{ getProperty('title') || '標題' }}</h1>
          <p class="lead">{{ getProperty('subtitle') || '副標題' }}</p>
          <ComponentRenderer
            v-for="childComponent in component.children"
            :key="childComponent.id"
            :component="childComponent"
            @select="$emit('select', $event)"
            @delete="$emit('delete', $event)"
          />
        </div>
      </template>
      
      <template v-else-if="component.type === 'alert'">
        {{ getProperty('content') || textContent }}
        <ComponentRenderer
          v-for="childComponent in component.children"
          :key="childComponent.id"
          :component="childComponent"
          @select="$emit('select', $event)"
          @delete="$emit('delete', $event)"
        />
      </template>
      

      
      <template v-else-if="component.children && component.children.length > 0">
        <!-- 對於 Bootstrap Row 組件，為每個子組件創建專用的包裝容器 -->
        <template v-if="component.type === 'row' || component.type === 'row-no-gutters'">
          <div 
            v-for="childComponent in component.children"
            :key="childComponent.id"
            :class="[
              'drop-zone',
              'bootstrap-child-container',
              childComponent.type,
              { 'inline-layout': checkNeedsInlineLayout(childComponent) }
            ]"
            :style="getChildContainerStyles(childComponent)"
            @drop="(e) => onDropChild(e, childComponent.id)"
            @dragover.prevent="(e) => onDragOverChild(e, childComponent.id)"
            @dragleave="onDragLeave"
          >
            <ComponentRenderer
              :component="childComponent"
              @select="$emit('select', $event)"
              @delete="$emit('delete', $event)"
            />
          </div>
        </template>
        <!-- 其他組件使用傳統的單一容器 -->
        <div 
          v-else
          :class="[
            'drop-zone',
            isBootstrapGridComponent ? 'bootstrap-child-container' : 'child-container',
            { 'inline-layout': needsInlineLayout }
          ]"
          @drop="(e) => onDropChild(e, component.id)"
          @dragover.prevent="(e) => onDragOverChild(e, component.id)"
          @dragleave="onDragLeave"
        >
          <ComponentRenderer
            v-for="childComponent in component.children"
            :key="childComponent.id"
            :component="childComponent"
            @select="$emit('select', $event)"
            @delete="$emit('delete', $event)"
          />
        </div>
      </template>
      
      <template v-else-if="component.allowChildren">
        <div 
          :class="[
            'drop-zone',
            isBootstrapGridComponent ? 'bootstrap-empty-container' : 'empty-container',
            { 'empty-column': isBootstrapColumnComponent }
          ]"
          @drop="(e) => onDropChild(e, component.id)"
          @dragover.prevent="(e) => onDragOverChild(e, component.id)"
          @dragleave="onDragLeave"
        >
          <div class="drop-placeholder">
            {{ isBootstrapColumnComponent ? '拖拉組件到列中' : '拖拉組件到這裡' }}
          </div>
        </div>
      </template>
      
      
      <template v-else-if="['label', 'field-label', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].includes(component.type)">
        {{ textContent }}
        <span v-if="(component.type === 'label' || component.type === 'field-label') && getProperty('required')" style="color: red; margin-left: 2px;">*</span>
      </template>
      
      <template v-else-if="textContent">
        {{ textContent }}
      </template>
    </component>
    </template>
  </div>
</template>

<script setup lang="ts">
/**
 * ComponentRenderer.vue Script 部分
 * 
 * 負責組件的邏輯處理，包括：
 * 1. 組件狀態管理（選中、懸停等）
 * 2. 動態屬性計算和樣式生成
 * 3. 拖拽事件處理
 * 4. Bootstrap Grid 系統的特殊邏輯
 * 5. 組件內容和標籤的動態決定
 */

// Vue 相關 imports
import { ref, computed } from 'vue'

// 頁面建構器相關 imports
import { usePageBuilderStore } from '@/stores/pageBuilder'
import type { ComponentData } from '@/types'

// 圖標組件
import { X } from 'lucide-vue-next'

// 設置組件名稱以支持遞歸渲染
defineOptions({
  name: 'ComponentRenderer'
})

// 組件 Props 介面定義
interface Props {
  component: ComponentData  // 要渲染的組件數據
}

// 組件 Emits 介面定義
interface Emits {
  (e: 'select', id: string): void    // 選中組件事件
  (e: 'delete', id: string): void    // 刪除組件事件
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()
const store = usePageBuilderStore()

// === 響應式數據 ===
const isHovered = ref(false)  // 滑鼠懸停狀態

// 計算組件是否被選中
const isSelected = computed(() => {
  return store.selectedComponentId === props.component.id
})

// 響應式計算屬性：確保組件屬性變化時重新計算
const componentProps = computed(() => {
  return getComponentProps()
})

// 響應式計算屬性：組件樣式（當樣式屬性變化時自動更新）
const componentStyles = computed(() => {
  return getComponentStyles()
})

// 響應式計算屬性：組件文字內容（當文字屬性變化時自動更新）
const textContent = computed(() => {
  return getTextContent()
})

// 創建響應式的屬性獲取函數：用於獲取特定屬性值
const getReactiveProperty = (name: string) => {
  return computed(() => {
    const prop = props.component.properties.find(p => p.name === name)
    return prop?.value
  })
}

// 判斷是否為 Bootstrap Grid 系統組件
const isBootstrapGridComponent = computed(() => {
  return props.component.type.startsWith('container') || 
         props.component.type.startsWith('row') || 
         props.component.type.startsWith('col-') ||
         props.component.type === 'col'
})

// 判斷是否為 Bootstrap Column 組件
const isBootstrapColumnComponent = computed(() => {
  return props.component.type.startsWith('col-') ||
         props.component.type === 'col'
})

// 判斷是否為表單元件（需要外部標籤的元件）
const isFormComponent = computed(() => {
  // 這些元件需要外部標籤包裝
  const formComponents = ['el-input', 'el-input-number', 'el-select', 'el-switch', 'el-date-picker', 'el-time-picker', 'el-slider', 'el-rate', 'el-color-picker', 'el-upload', 'el-cascader']
  return formComponents.includes(props.component.type)
})

// 判斷是否為表單元件（用於 inline 佈局）
const isFormElement = computed(() => {
  const formElements = ['el-input', 'el-input-number', 'el-select', 'el-switch', 'el-date-picker', 'el-time-picker', 'el-slider', 'el-rate', 'el-color-picker']
  return formElements.includes(props.component.type)
})

/**
 * 獲取包裝器的動態樣式
 * 主要處理 field-label 組件的 display 屬性，讓包裝器與內部元素保持一致
 */
function getWrapperStyles(): any {
  const styles: any = {}
  
  // 對於 field-label 組件，讓包裝器的 display 與內部元素保持一致
  if (props.component.type === 'field-label') {
    const displayProp = props.component.properties.find(p => p.name === 'display')
    const displayValue = displayProp?.value || 'inline-block'
    styles.display = displayValue
    
    // 如果是 block 顯示，移除 vertical-align
    if (displayValue === 'block') {
      styles.verticalAlign = 'unset'
    } else {
      styles.verticalAlign = 'middle'
    }
  }
  
  return styles
}

/**
 * 判斷指定組件是否需要 inline 佈局（用於移除 inline-block 間隙）
 */
function checkNeedsInlineLayout(component: any): boolean {
  if (!component.children) return false
  
  // 檢查是否有 field-label 設為 inline-block 或 inline
  const hasInlineLabel = component.children.some((child: any) => {
    if (child.type === 'field-label') {
      const displayProp = child.properties.find((p: any) => p.name === 'display')
      const displayValue = displayProp?.value || 'inline-block'
      return displayValue === 'inline-block' || displayValue === 'inline'
    }
    return false
  })
  
  // 檢查是否有表單元件
  const hasFormElement = component.children.some((child: any) => 
    ['el-input', 'el-input-number', 'el-select', 'el-switch', 'el-date-picker', 'el-time-picker', 'el-slider', 'el-rate', 'el-color-picker'].includes(child.type)
  )
  
  return hasInlineLabel && hasFormElement
}

/**
 * 判斷容器是否需要 inline 佈局（用於移除 inline-block 間隙）
 */
const needsInlineLayout = computed(() => {
  return checkNeedsInlineLayout(props.component)
})



// === 核心函數 ===

/**
 * 獲取組件應該使用的 HTML 標籤或 Vue 組件名稱
 * @returns 返回對應的標籤名稱或組件名稱
 */
function getComponentTag() {
  // Element Plus 組件直接使用
  if (props.component.type.startsWith('el-')) {
    return props.component.type
  }
  // HTML 標籤組件直接使用原始標籤
  if (['label', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].includes(props.component.type)) {
    return props.component.type
  }
  // field-label 使用 span 標籤
  if (props.component.type === 'field-label') {
    return 'span'
  }
  // Bootstrap 和其他組件使用 div
  return 'div'
}

/**
 * 生成組件的屬性對象
 * 將組件定義中的屬性轉換為 Vue 組件可使用的 props 格式
 * 包含特殊處理邏輯：表格數據解析、Bootstrap 類別生成等
 * @returns 返回包含所有組件屬性的對象
 */
function getComponentProps() {
  const props_data: any = {}
  
  // 將屬性轉換為組件 props
  props.component.properties.forEach(prop => {
    if (prop.name === 'content' || prop.name === 'text') {
      // 文字內容特殊處理
      return
    }
    
    // 特殊處理表格數據
    if (props.component.type === 'el-table' && prop.name === 'data') {
      try {
        // 如果是字符串，嘗試解析為JSON
        if (typeof prop.value === 'string') {
          if (prop.value.trim() === '[]' || prop.value.trim() === '') {
            // 提供默認示例數據
            props_data[prop.name] = [
              { name: '張三', address: '台北市信義區' },
              { name: '李四', address: '台中市西屯區' },
              { name: '王五', address: '高雄市前鎮區' }
            ]
          } else {
            props_data[prop.name] = JSON.parse(prop.value)
          }
        } else {
          props_data[prop.name] = prop.value
        }
      } catch (error) {
        // 解析失敗時使用默認數據
        props_data[prop.name] = [
          { name: '張三', address: '台北市信義區' },
          { name: '李四', address: '台中市西屯區' }
        ]
      }
    } else {
      props_data[prop.name] = prop.value
    }
  })

  // 添加 Bootstrap 類名
  if (props.component.type === 'container') {
    const fluid = props.component.properties.find(p => p.name === 'fluid')?.value
    props_data.class = fluid ? 'container-fluid' : 'container'
  } else if (props.component.type === 'container-fluid') {
    props_data.class = 'container-fluid'
  } else if (['container-sm', 'container-md', 'container-lg', 'container-xl', 'container-xxl'].includes(props.component.type)) {
    props_data.class = props.component.type
  } else if (props.component.type === 'row' || props.component.type === 'row-no-gutters') {
    const gutters = props.component.properties.find(p => p.name === 'gutters')?.value
    const justify = props.component.properties.find(p => p.name === 'justify')?.value
    const align = props.component.properties.find(p => p.name === 'align')?.value
    
    let classes = [gutters !== false ? 'row' : 'row g-0']
    if (justify) classes.push(`justify-content-${justify}`)
    if (align) classes.push(`align-items-${align}`)
    
    props_data.class = classes.join(' ')
  } else if (props.component.type === 'col') {
    let classes = ['col']
    const sizeProps = ['size', 'sm', 'md', 'lg']
    const offset = props.component.properties.find(p => p.name === 'offset')?.value
    
    sizeProps.forEach(sizeProp => {
      const value = props.component.properties.find(p => p.name === sizeProp)?.value
      if (value && value !== 'auto' && value !== '') {
        if (sizeProp === 'size') {
          classes = [`col-${value}`]
        } else {
          classes.push(`col-${sizeProp}-${value}`)
        }
      }
    })
    
    if (offset) classes.push(`offset-${offset}`)
    props_data.class = classes.join(' ')
  } else if (props.component.type.startsWith('col-')) {
    // 處理預設的列組件（col-6, col-4, col-3 等）
    let classes = [props.component.type]
    const responsiveProps = ['sm', 'md', 'lg', 'xl', 'xxl']
    
    responsiveProps.forEach(sizeProp => {
      const value = props.component.properties.find(p => p.name === sizeProp)?.value
      if (value && value !== '') {
        classes.push(`col-${sizeProp}-${value}`)
      }
    })
    
    const offset = props.component.properties.find(p => p.name === 'offset')?.value
    if (offset) classes.push(`offset-${offset}`)
    
    props_data.class = classes.join(' ')
  } else if (props.component.type === 'card') {
    props_data.class = 'card'
  } else if (props.component.type === 'navbar') {
    const expand = props.component.properties.find(p => p.name === 'expand')?.value || 'lg'
    const color = props.component.properties.find(p => p.name === 'color')?.value || 'light'
    const bgColor = props.component.properties.find(p => p.name === 'bgColor')?.value || 'light'
    props_data.class = `navbar navbar-expand-${expand} navbar-${color} bg-${bgColor}`
  } else if (props.component.type === 'jumbotron') {
    const fluid = props.component.properties.find(p => p.name === 'fluid')?.value
    props_data.class = fluid ? 'jumbotron jumbotron-fluid' : 'jumbotron'
  } else if (props.component.type === 'alert') {
    const type = props.component.properties.find(p => p.name === 'type')?.value || 'primary'
    const dismissible = props.component.properties.find(p => p.name === 'dismissible')?.value
    props_data.class = `alert alert-${type}${dismissible ? ' alert-dismissible' : ''}`
  } else if (props.component.type === 'breadcrumb') {
    // breadcrumb 會在模板中處理
  }

  return props_data
}

/**
 * 為 Bootstrap Row 的子組件（Column）生成容器樣式
 * 這是處理 Bootstrap Grid 系統的關鍵函數，確保每個 Column 獲得正確的 flexbox 屬性
 * @param childComponent 子組件數據
 * @returns 返回包含 flex、width、padding 等屬性的樣式對象
 */
function getChildContainerStyles(childComponent: any): any {
  // 根據子組件的類型設定容器的 flex 屬性
  const childType = childComponent.type
  
  const baseStyles: any = {
    position: 'relative',
    minHeight: '40px',
    paddingLeft: '0.75rem',
    paddingRight: '0.75rem'
  }
  
  if (childType === 'col-6') {
    return { ...baseStyles, flex: '0 0 50%', width: '50%', maxWidth: '50%' }
  } else if (childType === 'col-4') {
    return { ...baseStyles, flex: '0 0 33.333333%', width: '33.333333%', maxWidth: '33.333333%' }
  } else if (childType === 'col-3') {
    return { ...baseStyles, flex: '0 0 25%', width: '25%', maxWidth: '25%' }
  } else if (childType === 'col-8') {
    return { ...baseStyles, flex: '0 0 66.666667%', width: '66.666667%', maxWidth: '66.666667%' }
  } else if (childType === 'col-12') {
    return { ...baseStyles, flex: '0 0 100%', width: '100%', maxWidth: '100%' }
  } else if (childType.startsWith('col-')) {
    // 通用處理其他 column 類型
    const size = parseInt(childType.replace('col-', ''))
    if (!isNaN(size)) {
      const percentage = (size / 12) * 100
      return { ...baseStyles, flex: `0 0 ${percentage}%`, width: `${percentage}%`, maxWidth: `${percentage}%` }
    }
  }
  return baseStyles
}

function getContainerStyles() {
  // 保留舊方法以備其他組件使用
  return {}
}

/**
 * 生成組件的內聯樣式
 * 處理 Bootstrap Grid 系統的特殊樣式需求，確保不干擾原生 Bootstrap 行為
 * @returns 返回處理後的樣式對象
 */
function getComponentStyles() {
  const styles = { ...props.component.styles }
  
  // 為 HTML 標籤組件（包括 field-label）添加屬性衍生的樣式，覆蓋默認值
  if (['label', 'field-label', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].includes(props.component.type)) {
    const display = props.component.properties.find(p => p.name === 'display')?.value
    const fontSize = props.component.properties.find(p => p.name === 'fontSize')?.value
    const fontWeight = props.component.properties.find(p => p.name === 'fontWeight')?.value
    const color = props.component.properties.find(p => p.name === 'color')?.value
    const backgroundColor = props.component.properties.find(p => p.name === 'backgroundColor')?.value
    const textAlign = props.component.properties.find(p => p.name === 'textAlign')?.value
    const lineHeight = props.component.properties.find(p => p.name === 'lineHeight')?.value
    const marginBottom = props.component.properties.find(p => p.name === 'marginBottom')?.value
    const marginRight = props.component.properties.find(p => p.name === 'marginRight')?.value
    const minWidth = props.component.properties.find(p => p.name === 'minWidth')?.value
    const verticalAlign = props.component.properties.find(p => p.name === 'verticalAlign')?.value
    
    // 屬性值會覆蓋默認樣式，避免重複
    if (display && display !== '') styles.display = display
    if (fontSize && fontSize !== '') styles.fontSize = fontSize
    if (fontWeight && fontWeight !== '') styles.fontWeight = fontWeight
    if (color && color !== '') styles.color = color
    if (backgroundColor && backgroundColor !== '' && backgroundColor !== 'transparent') styles.backgroundColor = backgroundColor
    if (textAlign && textAlign !== '') styles.textAlign = textAlign
    if (lineHeight && lineHeight !== '') styles.lineHeight = lineHeight
    if (marginBottom && marginBottom !== '') styles.marginBottom = marginBottom
    if (marginRight && marginRight !== '') styles.marginRight = marginRight
    if (minWidth && minWidth !== '') styles.minWidth = minWidth
    if (verticalAlign && verticalAlign !== '') styles.verticalAlign = verticalAlign
  }
  
  // 為 Bootstrap Grid 組件移除會干擾佈局的樣式
  if (isBootstrapGridComponent.value) {
    // 移除會破壞 Bootstrap Grid 的樣式（但不包括 field-label）
    if (props.component.type !== 'field-label') {
      delete styles.minHeight
      delete styles.margin
      delete styles.width
      delete styles.height
      delete styles.display
      delete styles.flex
      delete styles.flexDirection
      delete styles.flexWrap
      delete styles.justifyContent
      delete styles.alignItems
    }
    
    // 為特定的 Bootstrap 組件添加強制樣式
    if (props.component.type === 'row' || props.component.type === 'row-no-gutters') {
      styles.display = 'flex'
      styles.flexWrap = 'wrap'
      styles.marginLeft = '-0.75rem'
      styles.marginRight = '-0.75rem'
    } else if (props.component.type === 'col' || props.component.type.startsWith('col-')) {
      // Column 組件的樣式由包裝容器處理，這裡只設定基本樣式
      styles.position = 'relative'
      styles.width = '100%'
      styles.minHeight = '40px'
      
      // 如果列是空的，添加視覺提示
      if (!props.component.children || props.component.children.length === 0) {
        styles.border = '2px dashed #28a745'
        styles.backgroundColor = 'rgba(40, 167, 69, 0.05)'
        styles.display = 'flex'
        styles.alignItems = 'center'
        styles.justifyContent = 'center'
      }
    }
    
    // 在編輯模式下保留視覺化樣式（border, padding）幫助識別組件邊界
  }
  
  return styles
}

/**
 * 獲取組件的文字內容
 * 支援 'content' 和 'text' 兩種屬性名稱
 * @returns 返回組件的文字內容
 */
function getTextContent() {
  const textProp = props.component.properties.find(p => 
    p.name === 'content' || p.name === 'text'
  )
  return textProp?.value || ''
}

/**
 * 獲取組件的特定屬性值
 * @param name 屬性名稱
 * @returns 返回屬性值
 */
function getProperty(name: string) {
  const prop = props.component.properties.find(p => p.name === name)
  return prop?.value
}

function updateChildren(newChildren: ComponentData[]) {
  store.updateComponent(props.component.id, { children: newChildren })
}

function onDragOver(event: DragEvent) {
  event.preventDefault()
  event.stopPropagation()
  event.dataTransfer!.dropEffect = 'copy'
}

/**
 * 處理組件拖拽放置事件
 * 當從組件庫拖拽組件到容器中時觸發
 * @param event 拖拽事件對象
 * @param parentId 父組件ID（可選）
 */
function onDropChild(event: DragEvent, parentId?: string) {
  event.preventDefault()
  event.stopPropagation()
  
  // 移除視覺反饋
  const target = event.currentTarget as HTMLElement
  target.classList.remove('drag-over')
  
  try {
    const componentData = event.dataTransfer?.getData('application/json')
    if (componentData) {
      const componentDef = JSON.parse(componentData)
      // 使用傳入的 parentId 或當前組件的 id
      const targetParentId = parentId || props.component.id
      store.addComponent(componentDef, targetParentId)
    }
  } catch (error) {
    console.error('Failed to parse dropped component:', error)
  }
}

function onDragOverChild(event: DragEvent, parentId?: string) {
  event.preventDefault()
  event.stopPropagation()
  event.dataTransfer!.dropEffect = 'copy'
  
  // 添加視覺反饋
  const target = event.currentTarget as HTMLElement
  target.classList.add('drag-over')
}

function onDragLeave(event: DragEvent) {
  event.preventDefault()
  event.stopPropagation()
  
  // 只有當離開的是當前元素時才移除樣式
  const target = event.currentTarget as HTMLElement
  if (!target.contains(event.relatedTarget as Node)) {
    target.classList.remove('drag-over')
  }
}

function getTableColumns() {
  try {
    // 直接從組件屬性中獲取數據，避免遞歸
    if (!props.component || !props.component.properties) {
      return [
        { prop: 'name', label: '姓名', width: '180' },
        { prop: 'address', label: '地址', width: '' }
      ]
    }
    
    const dataProperty = props.component.properties.find(p => p.name === 'data')
    if (!dataProperty) {
      return [
        { prop: 'name', label: '姓名', width: '180' },
        { prop: 'address', label: '地址', width: '' }
      ]
    }
  
  let data
  try {
    if (typeof dataProperty.value === 'string') {
      if (dataProperty.value.trim() === '[]' || dataProperty.value.trim() === '') {
        data = [
          { name: '張三', address: '台北市信義區' },
          { name: '李四', address: '台中市西屯區' }
        ]
      } else {
        data = JSON.parse(dataProperty.value)
      }
    } else {
      data = dataProperty.value
    }
  } catch (error) {
    data = [
      { name: '張三', address: '台北市信義區' },
      { name: '李四', address: '台中市西屯區' }
    ]
  }
  
  if (!data || !Array.isArray(data) || data.length === 0) {
    return [
      { prop: 'name', label: '姓名', width: '180' },
      { prop: 'address', label: '地址', width: '' }
    ]
  }
  
    // 根據第一行數據自動生成列
    const firstRow = data[0]
    return Object.keys(firstRow).map(key => ({
      prop: key,
      label: key === 'name' ? '姓名' : 
             key === 'address' ? '地址' :
             key === 'age' ? '年齡' :
             key === 'phone' ? '電話' :
             key === 'email' ? '信箱' : key,
      width: key === 'name' ? '180' : ''
    }))
  } catch (error) {
    console.error('Error in getTableColumns:', error)
    return [
      { prop: 'name', label: '姓名', width: '180' },
      { prop: 'address', label: '地址', width: '' }
    ]
  }
}
</script>

<style scoped>
.component-wrapper {
  position: relative;
  transition: all 0.2s ease;
  min-height: 20px;
}

/* 表單標籤元件的包裝器 - 動態設置 display，與內部元素保持一致 */
.component-wrapper.field-label {
  min-height: unset;
  vertical-align: middle;
  /* display 將由 Vue 動態設置 */
}

/* 表單元件的包裝器 - 支援 inline 佈局 */
.component-wrapper.form-element {
  display: inline-block;
  min-height: unset;
  vertical-align: middle;
}

/* Bootstrap Grid 組件的特殊處理 - 讓包裝器不影響 Grid 佈局 */
.component-wrapper.bootstrap-grid {
  min-height: unset !important;
  width: 100% !important;
  flex: none !important; /* 讓包裝器不參與 flex 計算 */
  display: block !important;
}

/* Column 組件的包裝器特殊處理 */
.component-wrapper.bootstrap-column {
  min-height: unset !important;
  /* 讓 Column 包裝器表現得像內部的 Column 元素一樣 */
  flex: 0 0 auto !important;
  width: auto !important;
  display: block !important;
}

/* 確保 Bootstrap Grid 樣式能正確應用 */
:deep(.row) {
  display: flex !important;
  flex-wrap: wrap !important;
  margin-right: -0.75rem !important;
  margin-left: -0.75rem !important;
}

/* 只為自動寬度的 col 設置 flex-grow */
:deep(.col) {
  position: relative !important;
  flex-basis: 0 !important;
  flex-grow: 1 !important;
  max-width: 100% !important;
  padding-right: 0.75rem !important;
  padding-left: 0.75rem !important;
}

/* 固定寬度的列不應該被覆蓋 */
:deep([class*="col-"]) {
  position: relative !important;
  padding-right: 0.75rem !important;
  padding-left: 0.75rem !important;
}

/* 具體的列寬設定 */
:deep(.col-6) {
  flex: 0 0 50% !important;
  max-width: 50% !important;
}

/* 確保容器有正確的寬度 */
:deep(.container) {
  width: 100% !important;
  padding-right: 15px !important;
  padding-left: 15px !important;
  margin-right: auto !important;
  margin-left: auto !important;
}

/* 強制 Bootstrap Grid 系統的核心規則 */
.bootstrap-grid :deep(.row) {
  display: flex !important;
  flex-wrap: wrap !important;
  margin-right: -0.75rem !important;
  margin-left: -0.75rem !important;
}

.bootstrap-grid :deep(.col-6) {
  flex: 0 0 auto !important;
  width: 50% !important;
}

.component-wrapper.hover {
  outline: 1px dashed #409eff;
  outline-offset: 2px;
}

.component-wrapper.selected {
  outline: 2px solid #409eff;
  outline-offset: 2px;
}

.component-controls {
  position: absolute;
  top: -32px;
  left: 0;
  right: 0;
  height: 28px;
  background: #409eff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  font-size: 12px;
  z-index: 10;
  border-radius: 4px 4px 0 0;
}

.component-label {
  font-weight: 500;
}

.control-buttons {
  display: flex;
  gap: 4px;
}

.control-icon {
  width: 14px;
  height: 14px;
}

/* Element Plus 組件樣式調整 */
:deep(.el-button) {
  margin: 2px;
}

:deep(.el-input) {
  margin: 2px;
}

:deep(.el-card) {
  margin: 4px;
}

/* Bootstrap Grid 組件樣式修正 - 移除會破壞佈局的 margin */
:deep(.container),
:deep(.container-fluid),
:deep(.container-sm),
:deep(.container-md),
:deep(.container-lg),
:deep(.container-xl),
:deep(.container-xxl) {
  margin: 0 !important;
}

:deep(.row) {
  margin: 0 !important;
}

:deep([class*="col-"]) {
  margin: 0 !important;
  padding-left: 0.75rem !important;
  padding-right: 0.75rem !important;
}

/* 確保 Bootstrap column 容器正確繼承 flexbox 屬性 */
.bootstrap-child-container {
  position: relative;
  min-height: unset;  /* 統一使用 unset */
  padding: 0;
  margin: 0;
  line-height: 1.5;
  /* 不設置 display 和 width，讓內聯樣式控制 */
}

.drop-zone {
  position: relative;
  min-height: 40px;
  /* 不再預設 font-size: 0，避免影響 block 顯示 */
}

/* 動態控制 inline-block 間隙移除 */
.drop-zone.inline-layout {
  font-size: 0;
  line-height: 1.5;
}

.drop-zone.inline-layout .component-wrapper {
  font-size: 14px;
}

/* Bootstrap Grid 內的額外支援 */
/* Bootstrap Grid 容器內 drop-zone 的組件樣式 - 移除強制 display，讓用戶設定生效 */
.bootstrap-child-container .drop-zone .component-wrapper.field-label,
.bootstrap-child-container .drop-zone .component-wrapper.form-element {
  vertical-align: middle;
  min-height: unset;
}

.drop-zone:hover {
  background-color: rgba(64, 158, 255, 0.05);
  border: 1px dashed #409eff;
}

.drop-zone.drag-over {
  background-color: rgba(64, 158, 255, 0.1);
  border: 2px solid #409eff;
  border-radius: 4px;
}

.child-container {
  min-height: 50px;
  padding: 5px;
}

.empty-container {
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px dashed #ddd;
  border-radius: 4px;
  background-color: #fafafa;
}

/* Bootstrap Grid 容器的 inline-layout 支援 */
.bootstrap-child-container.inline-layout {
  font-size: 0; /* 移除 inline-block 元素間的空白間隙 */
}

/* 為 Bootstrap Grid 內的組件包裝器恢復字體大小 */
.bootstrap-child-container .component-wrapper {
  font-size: 14px;
}

/* 在 Bootstrap Grid 內強制 inline-block 佈局 */
/* Bootstrap Grid 容器內的組件樣式 - 移除強制 display，讓用戶設定生效 */
.bootstrap-child-container .component-wrapper.field-label,
.bootstrap-child-container .component-wrapper.form-element {
  vertical-align: middle;
  min-height: unset;
}

/* 動態樣式由 Vue 的 getContainerStyles 方法處理 */

/* 拖拽時的視覺反饋，但仍保持 display: contents */
.bootstrap-child-container.drag-over {
  /* 強制保持 display: contents，即使在拖拽狀態 */
  display: contents !important;
  /* 由於 display: contents 不能直接設置背景，我們依賴子元素的視覺反饋 */
}

.bootstrap-empty-container {
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #409eff;
  border-radius: 4px;
  background-color: rgba(64, 158, 255, 0.05);
  padding: 0;
  width: 100%;
}

/* 空的列組件特殊樣式 */
.empty-column {
  min-height: 60px;
  border: 2px dashed #28a745 !important;
  background-color: rgba(40, 167, 69, 0.08) !important;
}

.empty-column .drop-placeholder {
  color: #28a745;
  font-weight: 500;
}

/* Bootstrap 隱藏拖拽區域 - 不佔用佈局空間但能接收拖拽 */
.bootstrap-drop-zone {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  opacity: 0;
  pointer-events: none;
}

.bootstrap-drop-zone.drag-over {
  pointer-events: auto;
  opacity: 0.1;
  background-color: rgba(64, 158, 255, 0.2);
}

.drop-placeholder {
  color: #999;
  font-size: 14px;
  pointer-events: none;
}

.drop-placeholder {
  padding: 20px;
  text-align: center;
  color: #909399;
  font-size: 14px;
  border: 2px dashed #ddd;
  border-radius: 4px;
  background-color: #fafafa;
}

.empty-container {
  min-height: 60px;
  padding: 10px;
}

.child-container {
  min-height: 40px;
}

.table-wrapper {
  overflow-x: auto;
  max-width: 100%;
  width: 100%;
}

.table-wrapper :deep(.el-table) {
  max-width: 100%;
}


</style>