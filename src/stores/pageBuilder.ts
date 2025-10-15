/**
 * 頁面建構器核心狀態管理
 * ==============================
 * 這是頁面建構器的核心 Pinia Store，負責管理整個應用的狀態，包括：
 * - 元件樹狀結構與選擇狀態
 * - 專案管理與持久化
 * - 操作歷史與撤銷/重做功能
 * - HTML 解析與元件創建
 * 
 * 使用 Composition API 語法，提供響應式狀態管理
 * 
 * @author AI Assistant
 * @version 1.0
 * @since 2024
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { ComponentData, Project, ComponentDefinition } from '@/types'

/**
 * 頁面建構器主要 Store
 * 使用 Composition API 語法定義，提供完整的狀態管理功能
 */
export const usePageBuilderStore = defineStore('pageBuilder', () => {
  // ===== 核心狀態定義 =====
  
  /** 元件樹狀資料 - 包含所有頁面元件的階層結構 */
  const components = ref<ComponentData[]>([])
  
  /** 當前選中的元件 ID - 用於屬性編輯器顯示 */
  const selectedComponentId = ref<string | null>(null)
  
  /** 當前專案資訊 - 包含專案名稱、描述等元數據 */
  const currentProject = ref<Project | null>(null)
  
  /** 操作歷史記錄 - 用於撤銷/重做功能 */
  const history = ref<ComponentData[][]>([])
  
  /** 歷史記錄指標 - 當前位於歷史中的哪一步 */
  const historyIndex = ref(0)

  // ===== 計算屬性 =====
  
  /** 
   * 當前選中的元件物件
   * 根據 selectedComponentId 動態查找對應的元件資料
   */
  const selectedComponent = computed(() => {
    if (!selectedComponentId.value) return null
    return findComponentById(selectedComponentId.value)
  })

  /** 是否可以撤銷 - 當歷史指標大於 0 時可撤銷 */
  const canUndo = computed(() => historyIndex.value > 0)
  
  /** 是否可以重做 - 當歷史指標小於最大長度時可重做 */
  const canRedo = computed(() => historyIndex.value < history.value.length - 1)

  // ===== 輔助函數 =====
  
  /**
   * 根據 ID 查找元件
   * 遞迴搜尋整個元件樹來找到指定的元件
   * @param id 要查找的元件 ID
   * @param list 要搜尋的元件列表，預設為根元件列表
   * @returns 找到的元件物件，如果沒找到則回傳 null
   */
  function findComponentById(id: string, list: ComponentData[] = components.value): ComponentData | null {
    for (const component of list) {
      if (component.id === id) return component
      if (component.children) {
        const found = findComponentById(id, component.children)
        if (found) return found
      }
    }
    return null
  }

  /**
   * 生成唯一 ID
   * 使用隨機數生成 9 位字符的唯一識別碼
   * @returns 生成的唯一 ID 字符串
   */
  function generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  /**
   * 保存當前狀態到歷史記錄
   * 用於實現撤銷/重做功能，每次操作後調用此函數
   * 會自動清理超過 50 筆的歷史記錄以節省記憶體
   */
  function saveToHistory() {
    // 移除當前位置之後的歷史記錄（分支歷史）
    history.value = history.value.slice(0, historyIndex.value + 1)
    // 添加新的歷史記錄（深拷貝避免引用問題）
    history.value.push(JSON.parse(JSON.stringify(components.value)))
    historyIndex.value = history.value.length - 1
    
    // 限制歷史記錄數量，避免記憶體過度使用
    if (history.value.length > 50) {
      history.value.shift()
      historyIndex.value--
    }
  }

  // ===== Actions (操作函數) =====
  
  /**
   * 添加新元件
   * 根據元件定義創建新的元件實例並加入到指定的父元件或根層級
   * @param componentDef 元件定義，包含類型、標籤、預設屬性等
   * @param parentId 父元件 ID，如果未提供則加入到根層級
   */
  function addComponent(componentDef: ComponentDefinition, parentId?: string) {
    const newComponent: ComponentData = {
      id: generateId(),
      type: componentDef.type,
      name: componentDef.name,
      tag: componentDef.tag,
      // 深拷貝預設屬性和樣式，避免引用共享問題
      properties: JSON.parse(JSON.stringify(componentDef.defaultProperties)),
      styles: JSON.parse(JSON.stringify(componentDef.defaultStyles)),
      children: componentDef.allowChildren ? [] : undefined,
      allowChildren: componentDef.allowChildren
    }

    if (parentId) {
      // 加入到指定的父元件
      const parent = findComponentById(parentId)
      if (parent && parent.children) {
        parent.children.push(newComponent)
      }
    } else {
      // 加入到根層級
      components.value.push(newComponent)
    }

    saveToHistory()
    selectedComponentId.value = newComponent.id
  }

  /**
   * 移除元件
   * 從元件樹中移除指定的元件，支援遞迴搜尋
   * @param id 要移除的元件 ID
   */
  function removeComponent(id: string) {
    /**
     * 從列表中遞迴移除元件
     * @param list 要搜尋的元件列表
     * @returns 是否成功移除
     */
    function removeFromList(list: ComponentData[]): boolean {
      const index = list.findIndex(c => c.id === id)
      if (index > -1) {
        list.splice(index, 1)
        return true
      }
      
      // 遞迴搜尋子元件
      for (const component of list) {
        if (component.children && removeFromList(component.children)) {
          return true
        }
      }
      return false
    }

    removeFromList(components.value)
    // 如果移除的是當前選中的元件，清除選擇狀態
    if (selectedComponentId.value === id) {
      selectedComponentId.value = null
    }
    saveToHistory()
  }

  /**
   * 更新元件資料
   * 使用部分更新的方式修改元件的屬性
   * @param id 元件 ID
   * @param updates 要更新的屬性物件
   */
  function updateComponent(id: string, updates: Partial<ComponentData>) {
    const component = findComponentById(id)
    if (component) {
      Object.assign(component, updates)
      saveToHistory()
    }
  }

  /**
   * 更新元件屬性
   * 修改元件的特定屬性值
   * @param id 元件 ID
   * @param propertyName 屬性名稱
   * @param value 新的屬性值
   */
  function updateComponentProperty(id: string, propertyName: string, value: any) {
    const component = findComponentById(id)
    if (component) {
      const property = component.properties.find(p => p.name === propertyName)
      if (property) {
        property.value = value
        saveToHistory()
      }
    }
  }

  /**
   * 更新元件樣式
   * 修改元件的 CSS 樣式屬性
   * @param id 元件 ID
   * @param styleName 樣式名稱
   * @param value 新的樣式值
   */
  function updateComponentStyle(id: string, styleName: string, value: any) {
    const component = findComponentById(id)
    if (component) {
      component.styles[styleName] = value
      saveToHistory()
    }
  }

  /**
   * 更新元件 ID
   * 修改元件的唯一識別碼，會檢查重複性
   * @param oldId 原始 ID
   * @param newId 新的 ID
   * @throws 如果新 ID 已存在則拋出錯誤
   */
  function updateComponentId(oldId: string, newId: string) {
    // 檢查新ID是否已存在
    if (newId && newId !== oldId && findComponentById(newId)) {
      throw new Error('ID 已存在，請使用不同的 ID')
    }
    
    const component = findComponentById(oldId)
    if (component && newId && newId.trim() !== '') {
      component.id = newId.trim()
      
      // 如果當前選中的是這個組件，更新選中的ID
      if (selectedComponentId.value === oldId) {
        selectedComponentId.value = newId.trim()
      }
      
      saveToHistory()
    }
  }

  /**
   * 選擇元件
   * 設定當前選中的元件，用於屬性編輯器顯示
   * @param id 要選中的元件 ID，null 表示取消選擇
   */
  function selectComponent(id: string | null) {
    selectedComponentId.value = id
  }

  /**
   * 清空畫布
   * 移除所有元件並重置選擇狀態
   */
  function clearCanvas() {
    components.value = []
    selectedComponentId.value = null
    saveToHistory()
  }

  /**
   * 撤銷操作
   * 回復到上一個歷史狀態
   */
  function undo() {
    if (canUndo.value) {
      historyIndex.value--
      components.value = JSON.parse(JSON.stringify(history.value[historyIndex.value]))
      selectedComponentId.value = null
    }
  }

  /**
   * 重做操作
   * 前進到下一個歷史狀態
   */
  function redo() {
    if (canRedo.value) {
      historyIndex.value++
      components.value = JSON.parse(JSON.stringify(history.value[historyIndex.value]))
      selectedComponentId.value = null
    }
  }

  /**
   * 載入專案
   * 從專案資料載入元件樹和專案資訊
   * @param project 要載入的專案物件
   */
  function loadProject(project: Project) {
    currentProject.value = project
    components.value = JSON.parse(JSON.stringify(project.components))
    selectedComponentId.value = null
    // 重置歷史記錄
    history.value = [JSON.parse(JSON.stringify(components.value))]
    historyIndex.value = 0
  }

  /**
   * 保存專案
   * 將當前狀態打包成專案物件
   * @returns 專案物件，包含所有必要的專案資訊
   */
  function saveProject(): Project {
    const project: Project = {
      id: currentProject.value?.id || generateId(),
      name: currentProject.value?.name || '未命名專案',
      description: currentProject.value?.description,
      components: JSON.parse(JSON.stringify(components.value)),
      styles: '',
      createdAt: currentProject.value?.createdAt || new Date(),
      updatedAt: new Date()
    }
    currentProject.value = project
    return project
  }

  /**
   * 應用 HTML 代碼到畫布
   * 智能解析 HTML 字符串並轉換為元件樹結構
   * 會嘗試保持原有元件的屬性和樣式設定
   * @param html 要解析的 HTML 字符串
   */
  function applyHtml(html: string) {
    try {
      // 創建一個臨時 DOM 來解析 HTML
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = html
      
      // 智能的 HTML 到組件的轉換 - 保持原有組件結構和樣式
      const newComponents: ComponentData[] = []
      
      // 建立原有組件的映射表，用於保持原有屬性
      const originalComponentsMap = new Map<string, ComponentData>()
      
      /**
       * 建立原有元件的映射表
       * 遞迴遍歷所有元件，建立 ID 到元件的映射關係
       * @param componentList 要處理的元件列表
       */
      function buildComponentMap(componentList: ComponentData[]) {
        componentList.forEach(comp => {
          originalComponentsMap.set(comp.id, comp)
          if (comp.children) {
            buildComponentMap(comp.children)
          }
        })
      }
      
      buildComponentMap(components.value)
      
      /**
       * 判斷 DOM 元素是否應該轉換為元件
       * 根據標籤名稱和 CSS 類別判斷是否為可識別的元件類型
       * @param element 要檢查的 DOM 元素
       * @returns 是否應該成為元件
       */
      const isComponentElement = (element: Element): boolean => {
        const tagName = element.tagName.toLowerCase()
        const classList = Array.from(element.classList)
        
        // 明確的組件標籤
        if (tagName.startsWith('el-')) return true
        
        // Bootstrap 組件
        if (classList.some(cls => ['container', 'container-fluid', 'row', 'card', 'navbar', 'alert', 'jumbotron'].includes(cls))) return true
        if (classList.some(cls => cls.startsWith('col'))) return true
        
        // 表單元素
        if (['button', 'input', 'textarea', 'select'].includes(tagName)) return true
        if (classList.includes('btn')) return true
        
        // 媒體元素
        if (['img', 'video', 'audio'].includes(tagName)) return true
        
        return false
      }
      
      /**
       * 根據 DOM 元素推測元件類型
       * 分析標籤名稱和 CSS 類別來推斷應該使用的元件類型
       * @param element 要分析的 DOM 元素
       * @returns 推測的元件類型字符串
       */
      const guessComponentType = (element: Element): string => {
        const tagName = element.tagName.toLowerCase()
        const classList = Array.from(element.classList)
        
        if (tagName.startsWith('el-')) return tagName
        
        if (tagName === 'div') {
          if (classList.includes('container')) return 'container'
          if (classList.includes('container-fluid')) return 'container-fluid'
          if (classList.includes('row')) return 'row'
          if (classList.some(cls => cls.startsWith('col'))) return 'col'
          if (classList.includes('card')) return 'card'
          if (classList.includes('alert')) return 'alert'
          if (classList.includes('jumbotron')) return 'jumbotron'
        } else if (tagName === 'nav' && classList.includes('navbar')) {
          return 'navbar'
        } else if (tagName === 'button' || classList.includes('btn')) {
          return 'el-button'
        } else if (tagName === 'input') {
          return 'el-input'
        } else if (tagName === 'img') {
          return 'el-image'
        }
        
        return 'el-text' // 默認為文字組件
      }
      
      /**
       * 解析 DOM 元素為元件資料
       * 將單個 DOM 元素轉換為元件物件，支援保持原有元件的屬性
       * @param element 要解析的 DOM 元素
       * @param existingComponent 現有的元件資料（可選）
       * @returns 轉換後的元件物件，如果無法轉換則回傳 null
       */
      const parseElement = (element: Element, existingComponent?: ComponentData): ComponentData | null => {
        const tagName = element.tagName.toLowerCase()
        const classList = Array.from(element.classList)
        
        // 檢查是否有 data-component-id 屬性來識別原有組件
        const existingId = element.getAttribute('data-component-id')
        const originalComponent = existingId ? originalComponentsMap.get(existingId) : null
        
        // 如果沒有 data-component-id 屬性，且不是明顯的組件標籤，則跳過
        if (!existingId && !isComponentElement(element)) {
          return null
        }
        
        let componentType = originalComponent ? originalComponent.type : guessComponentType(element)
        
        // 如果找到原有組件，保持其類型和屬性
        if (originalComponent && originalComponent.type === componentType) {
          componentType = originalComponent.type
        }
        
        // 獲取屬性 - 優先使用原有組件的屬性，然後才是默認值
        let properties: any[] = []
        let styles: Record<string, any> = {}
        
        if (originalComponent) {
          // 保持原有組件的屬性和樣式
          properties = JSON.parse(JSON.stringify(originalComponent.properties))
          styles = JSON.parse(JSON.stringify(originalComponent.styles))
        } else {
          // 新組件使用默認屬性
          const defaultProps = getDefaultPropertiesForType(componentType)
          properties = [...defaultProps]
        }
        
        // 更新文字內容（如果有變化）
        const textContent = element.textContent?.trim()
        if (textContent) {
          const textPropNames = ['text', 'content', 'title', 'label']
          let textProp = null
          
          for (const propName of textPropNames) {
            textProp = properties.find(p => p.name === propName)
            if (textProp) break
          }
          
          if (textProp) {
            textProp.value = textContent
          } else if (['el-button', 'el-text', 'el-link', 'label', 'span', 'p', 'h1', 'h2', 'h3'].includes(componentType)) {
            properties.push({ name: 'text', type: 'string', value: textContent })
          }
        }
        
        // 解析 Bootstrap 特殊屬性（只在沒有原有組件時）
        if (!originalComponent && componentType === 'col') {
          const colClasses = classList.filter(cls => cls.startsWith('col'))
          if (colClasses.length > 0 && colClasses[0]) {
            const sizeProp = properties.find(p => p.name === 'size')
            if (sizeProp && colClasses[0] !== 'col') {
              const size = colClasses[0].replace('col-', '')
              sizeProp.value = size
            }
          }
        }
        
        // 解析新的內聯樣式（合併到現有樣式中）
        if (element.getAttribute('style')) {
          const styleAttr = element.getAttribute('style')!
          const styleRules = styleAttr.split(';')
          styleRules.forEach(rule => {
            const [property, value] = rule.split(':').map(s => s.trim())
            if (property && value) {
              styles[property] = value
            }
          })
        }
        
        const component: ComponentData = {
          id: originalComponent ? originalComponent.id : generateId(),
          type: componentType,
          name: originalComponent ? originalComponent.name : getComponentName(componentType),
          tag: componentType.startsWith('el-') ? componentType : tagName,
          properties,
          styles,
          children: [],
          allowChildren: originalComponent ? originalComponent.allowChildren : hasChildren(componentType)
        }
        
        // 解析子元素
        if (component.allowChildren) {
          for (const child of element.children) {
            const childComponent = parseElement(child)
            if (childComponent) {
              component.children!.push(childComponent)
            }
          }
        }
        
        return component
      }
      
      // 輔助函數
      function getDefaultPropertiesForType(type: string) {
        // 這裡應該根據組件定義返回默認屬性
        const defaults: Record<string, any[]> = {
          'el-button': [
            { name: 'type', type: 'select', value: 'primary' },
            { name: 'text', type: 'string', value: '按鈕' }
          ],
          'el-text': [
            { name: 'content', type: 'string', value: '文字' },
            { name: 'type', type: 'select', value: 'default' }
          ],
          'el-input': [
            { name: 'placeholder', type: 'string', value: '請輸入' }
          ],
          'container': [
            { name: 'fluid', type: 'boolean', value: false }
          ],
          'row': [
            { name: 'gutters', type: 'boolean', value: true }
          ],
          'col': [
            { name: 'size', type: 'select', value: 'auto' }
          ]
        }
        return defaults[type] || []
      }
      
      function getComponentName(type: string): string {
        const names: Record<string, string> = {
          'el-button': '按鈕',
          'el-text': '文字',
          'el-input': '輸入框',
          'container': 'Bootstrap 容器',
          'row': 'Bootstrap 行',
          'col': 'Bootstrap 列',
          'card': 'Bootstrap 卡片'
        }
        return names[type] || type
      }
      
      function hasChildren(type: string): boolean {
        return ['container', 'container-fluid', 'row', 'col', 'card', 'navbar', 'jumbotron', 'alert'].includes(type)
      }
      
      // 解析根元素
      for (const child of tempDiv.children) {
        const component = parseElement(child)
        if (component) {
          newComponents.push(component)
        }
      }
      
      // 替換當前組件樹，並保存到歷史記錄
      if (newComponents.length > 0) {
        components.value = newComponents
        saveToHistory()
        selectedComponentId.value = null
      }
      
      return true
    } catch (error) {
      console.error('Failed to parse HTML:', error)
      return false
    }
  }

  /**
   * 初始化 Store
   * 設定初始的歷史記錄狀態
   */
  function init() {
    history.value = [JSON.parse(JSON.stringify(components.value))]
    historyIndex.value = 0
  }

  // ===== Store API 導出 =====
  return {
    // === 響應式狀態 ===
    components,                    // 元件樹陣列
    selectedComponentId,           // 當前選中元件 ID
    currentProject,               // 當前專案資訊
    
    // === 計算屬性 ===
    selectedComponent,            // 當前選中元件物件
    canUndo,                     // 是否可撤銷
    canRedo,                     // 是否可重做
    
    // === 操作方法 ===
    addComponent,                // 添加元件
    removeComponent,             // 移除元件
    updateComponent,             // 更新元件
    updateComponentProperty,     // 更新元件屬性
    updateComponentStyle,        // 更新元件樣式
    updateComponentId,           // 更新元件 ID
    selectComponent,             // 選擇元件
    clearCanvas,                 // 清空畫布
    undo,                        // 撤銷操作
    redo,                        // 重做操作
    loadProject,                 // 載入專案
    saveProject,                 // 保存專案
    applyHtml,                   // 應用 HTML
    init,                        // 初始化
    findComponentById            // 查找元件
  }
})