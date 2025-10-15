/**
 * 元件定義檔
 * ==============
 * 定義頁面建構器中所有可用的元件類型和其預設配置
 * 包含以下元件類別：
 * - Layout Components: Bootstrap 佈局元件（容器、行、列）
 * - UI Components: Element Plus UI 元件（按鈕、輸入框等）
 * - Content Components: 內容展示元件（文字、圖片、卡片等）
 * 
 * 每個元件定義包含：
 * - 基本資訊：類型、名稱、圖示、分類
 * - 結構設定：HTML 標籤、是否允許子元件
 * - 預設屬性：可配置的屬性列表
 * - 預設樣式：初始 CSS 樣式
 * - 模板：HTML 輸出模板
 * 
 * @author AI Assistant
 * @version 1.0
 * @since 2024
 */

import type { ComponentDefinition } from '@/types'

/**
 * 佈局元件定義
 * 包含 Bootstrap Grid 系統的所有佈局元件
 */
export const layoutComponents: ComponentDefinition[] = [
  {
    type: 'container',
    name: 'Bootstrap 容器',
    icon: 'Box',
    category: 'layout', 
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'fluid', type: 'boolean', value: false }
    ],
    defaultStyles: {
      padding: '15px',
      minHeight: '100px',
      border: '2px dashed #ddd'
    },
    template: '<div class="container{{fluid ? \'-fluid\' : \'\'}}">{{children}}</div>'
  },
  {
    type: 'container-fluid',
    name: '流體容器',
    icon: 'Maximize',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [],
    defaultStyles: {
      padding: '20px',
      minHeight: '100px',
      border: '2px dashed #ddd',
      width: '100%'
    },
    template: '<div class="container-fluid">{{children}}</div>'
  },
  {
    type: 'row',
    name: 'Bootstrap 行',
    icon: 'Columns',
    category: 'layout',
    tag: 'div', 
    allowChildren: true,
    defaultProperties: [
      { name: 'gutters', type: 'boolean', value: true },
      { name: 'justify', type: 'select', value: '', options: ['', 'start', 'center', 'end', 'around', 'between', 'evenly'] },
      { name: 'align', type: 'select', value: '', options: ['', 'start', 'center', 'end', 'stretch', 'baseline'] },
      { name: 'rowCols', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', 'auto'] },
      { name: 'rowColsSm', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', 'auto'] },
      { name: 'rowColsMd', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', 'auto'] },
      { name: 'rowColsLg', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', 'auto'] },
      { name: 'gutter', type: 'select', value: '', options: ['', '0', '1', '2', '3', '4', '5'] }
    ],
    defaultStyles: {
      minHeight: '60px',
      border: '1px dashed #007bff',
      margin: '5px 0'
    },
    template: '<div class="row{{gutters ? \'\' : \' g-0\'}}{{justify ? \' justify-content-\' + justify : \'\'}}{{align ? \' align-items-\' + align : \'\'}}{{rowCols ? \' row-cols-\' + rowCols : \'\'}}{{rowColsSm ? \' row-cols-sm-\' + rowColsSm : \'\'}}{{rowColsMd ? \' row-cols-md-\' + rowColsMd : \'\'}}{{rowColsLg ? \' row-cols-lg-\' + rowColsLg : \'\'}}{{gutter ? \' g-\' + gutter : \'\'}}">{{children}}</div>'
  },
  {
    type: 'col',
    name: 'Bootstrap 列',
    icon: 'RectangleVertical',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'size', type: 'select', value: 'auto', options: ['auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'sm', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'md', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'lg', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'xl', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'xxl', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'offset', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'] },
      { name: 'offsetSm', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'] },
      { name: 'offsetMd', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'] },
      { name: 'offsetLg', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'] },
      { name: 'order', type: 'select', value: '', options: ['', '1', '2', '3', '4', '5', 'first', 'last'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    template: '<div class="col{{size !== \'auto\' ? \'-\' + size : \'\'}}{{sm ? \' col-sm-\' + sm : \'\'}}{{md ? \' col-md-\' + md : \'\'}}{{lg ? \' col-lg-\' + lg : \'\'}}{{xl ? \' col-xl-\' + xl : \'\'}}{{xxl ? \' col-xxl-\' + xxl : \'\'}}{{offset ? \' offset-\' + offset : \'\'}}{{offsetSm ? \' offset-sm-\' + offsetSm : \'\'}}{{offsetMd ? \' offset-md-\' + offsetMd : \'\'}}{{offsetLg ? \' offset-lg-\' + offsetLg : \'\'}}{{order ? \' order-\' + order : \'\'}}">{{children}}</div>'
  },
  {
    type: 'card',
    name: 'Bootstrap 卡片',
    icon: 'CreditCard',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'header', type: 'string', value: '卡片標題' },
      { name: 'showHeader', type: 'boolean', value: true },
      { name: 'showFooter', type: 'boolean', value: false },
      { name: 'footer', type: 'string', value: '卡片底部' }
    ],
    defaultStyles: {
      margin: '10px',
      minHeight: '200px'
    },
    template: '<div class="card">{{children}}</div>'
  },
  {
    type: 'navbar',
    name: '導航列',
    icon: 'Menu',
    category: 'layout',
    tag: 'nav',
    allowChildren: true,
    defaultProperties: [
      { name: 'brand', type: 'string', value: '品牌名稱' },
      { name: 'expand', type: 'select', value: 'lg', options: ['sm', 'md', 'lg', 'xl', 'xxl'] },
      { name: 'color', type: 'select', value: 'light', options: ['light', 'dark'] },
      { name: 'bgColor', type: 'select', value: 'light', options: ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'] }
    ],
    defaultStyles: {
      minHeight: '56px',
      padding: '8px 16px'
    },
    template: '<nav class="navbar navbar-expand-{{expand}} navbar-{{color}} bg-{{bgColor}}">{{children}}</nav>'
  },
  {
    type: 'jumbotron',
    name: '巨幕',
    icon: 'Monitor',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'title', type: 'string', value: '歡迎來到我們的網站' },
      { name: 'subtitle', type: 'string', value: '這裡是副標題描述' },
      { name: 'fluid', type: 'boolean', value: false }
    ],
    defaultStyles: {
      padding: '60px 30px',
      marginBottom: '30px',
      backgroundColor: '#e9ecef',
      borderRadius: '6px',
      textAlign: 'center'
    },
    template: '<div class="jumbotron{{fluid ? \' jumbotron-fluid\' : \'\'}}">{{children}}</div>'
  },
  {
    type: 'alert',
    name: '警告框',
    icon: 'AlertTriangle',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'type', type: 'select', value: 'primary', options: ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'] },
      { name: 'dismissible', type: 'boolean', value: false },
      { name: 'content', type: 'string', value: '這是一個警告訊息' }
    ],
    defaultStyles: {
      margin: '10px 0',
      padding: '12px'
    },
    template: '<div class="alert alert-{{type}}{{dismissible ? \' alert-dismissible\' : \'\'}}">{{children}}</div>'
  },
  {
    type: 'breadcrumb',
    name: '麵包屑',
    icon: 'ChevronRight',
    category: 'layout',
    tag: 'nav',
    allowChildren: true,
    defaultProperties: [],
    defaultStyles: {
      padding: '8px 0'
    },
    template: '<nav aria-label="breadcrumb"><ol class="breadcrumb">{{children}}</ol></nav>'
  },
  
  // 專門的 Grid 系統組件
  {
    type: 'container-sm',
    name: '響應式容器 (Small)',
    icon: 'Smartphone',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [],
    defaultStyles: {
      padding: '15px',
      minHeight: '100px',
      border: '2px dashed #6c757d'
    },
    template: '<div class="container-sm">{{children}}</div>'
  },
  {
    type: 'container-md',
    name: '響應式容器 (Medium)',
    icon: 'Tablet',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [],
    defaultStyles: {
      padding: '15px',
      minHeight: '100px',
      border: '2px dashed #6c757d'
    },
    template: '<div class="container-md">{{children}}</div>'
  },
  {
    type: 'container-lg',
    name: '響應式容器 (Large)',
    icon: 'Monitor',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [],
    defaultStyles: {
      padding: '15px',
      minHeight: '100px',
      border: '2px dashed #6c757d'
    },
    template: '<div class="container-lg">{{children}}</div>'
  },
  {
    type: 'container-xl',
    name: '響應式容器 (Extra Large)',
    icon: 'MonitorSpeaker',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [],
    defaultStyles: {
      padding: '15px',
      minHeight: '100px',
      border: '2px dashed #6c757d'
    },
    template: '<div class="container-xl">{{children}}</div>'
  },
  {
    type: 'container-xxl',
    name: '響應式容器 (XX Large)',
    icon: 'Tv',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [],
    defaultStyles: {
      padding: '15px',
      minHeight: '100px',
      border: '2px dashed #6c757d'
    },
    template: '<div class="container-xxl">{{children}}</div>'
  },
  
  // Grid Row 變體
  {
    type: 'row-no-gutters',
    name: '無間距行',
    icon: 'AlignJustify',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'justify', type: 'select', value: '', options: ['', 'start', 'center', 'end', 'around', 'between', 'evenly'] },
      { name: 'align', type: 'select', value: '', options: ['', 'start', 'center', 'end', 'stretch', 'baseline'] }
    ],
    defaultStyles: {
      minHeight: '60px',
      border: '1px dashed #007bff',
      margin: '5px 0'
    },
    template: '<div class="row g-0{{justify ? \' justify-content-\' + justify : \'\'}}{{align ? \' align-items-\' + align : \'\'}}">{{children}}</div>'
  },
  
  // 常用的 Column 預設組合
  {
    type: 'col-6',
    name: '半寬列 (6/12)',
    icon: 'Square',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'sm', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'md', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'lg', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    template: '<div class="col-6{{sm ? \' col-sm-\' + sm : \'\'}}{{md ? \' col-md-\' + md : \'\'}}{{lg ? \' col-lg-\' + lg : \'\'}}">{{children}}</div>'
  },
  {
    type: 'col-4',
    name: '三分之一列 (4/12)',
    icon: 'RectangleHorizontal',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'sm', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'md', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'lg', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    template: '<div class="col-4{{sm ? \' col-sm-\' + sm : \'\'}}{{md ? \' col-md-\' + md : \'\'}}{{lg ? \' col-lg-\' + lg : \'\'}}">{{children}}</div>'
  },
  {
    type: 'col-3',
    name: '四分之一列 (3/12)',
    icon: 'Square',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'sm', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'md', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'lg', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    template: '<div class="col-3{{sm ? \' col-sm-\' + sm : \'\'}}{{md ? \' col-md-\' + md : \'\'}}{{lg ? \' col-lg-\' + lg : \'\'}}">{{children}}</div>'
  },
  {
    type: 'col-8',
    name: '三分之二列 (8/12)',
    icon: 'Square',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'sm', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'md', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'lg', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    template: '<div class="col-8{{sm ? \' col-sm-\' + sm : \'\'}}{{md ? \' col-md-\' + md : \'\'}}{{lg ? \' col-lg-\' + lg : \'\'}}">{{children}}</div>'
  },
  {
    type: 'col-12',
    name: '全寬列 (12/12)',
    icon: 'Square',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'sm', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'md', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'lg', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    template: '<div class="col-12{{sm ? \' col-sm-\' + sm : \'\'}}{{md ? \' col-md-\' + md : \'\'}}{{lg ? \' col-lg-\' + lg : \'\'}}">{{children}}</div>'
  },
  
  // 自動寬度列
  {
    type: 'col-auto',
    name: '自動寬度列',
    icon: 'ArrowLeftRight',
    category: 'layout',
    tag: 'div',
    allowChildren: true,
    defaultProperties: [
      { name: 'sm', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'md', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { name: 'lg', type: 'select', value: '', options: ['', 'auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
    ],
    defaultStyles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #17a2b8'
    },
    template: '<div class="col-auto{{sm ? \' col-sm-\' + sm : \'\'}}{{md ? \' col-md-\' + md : \'\'}}{{lg ? \' col-lg-\' + lg : \'\'}}">{{children}}</div>'
  }
]

/**
 * Element Plus UI 元件定義
 * 包含所有可用的 Element Plus 元件，如按鈕、輸入框、表格等
 */
export const elementPlusComponents: ComponentDefinition[] = [
  // Basic 組件
  {
    type: 'el-button',
    name: '按鈕',
    icon: 'MousePointer',
    category: 'basic',
    tag: 'el-button',
    defaultProperties: [
      { name: 'type', type: 'select', value: 'default', options: ['default', 'primary', 'success', 'warning', 'danger', 'info'] },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'text', type: 'string', value: '按鈕' },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'loading', type: 'boolean', value: false },
      { name: 'plain', type: 'boolean', value: false },
      { name: 'round', type: 'boolean', value: false },
      { name: 'circle', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-button :type="type" :size="size" :disabled="disabled" :loading="loading" :plain="plain" :round="round" :circle="circle">{{text}}</el-button>'
  },
  {
    type: 'el-link',
    name: '文字連結',
    icon: 'Link',
    category: 'basic',
    tag: 'el-link',
    defaultProperties: [
      { name: 'type', type: 'select', value: 'default', options: ['default', 'primary', 'success', 'warning', 'danger', 'info'] },
      { name: 'text', type: 'string', value: '連結' },
      { name: 'href', type: 'string', value: '#' },
      { name: 'underline', type: 'boolean', value: true },
      { name: 'disabled', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-link :type="type" :href="href" :underline="underline" :disabled="disabled">{{text}}</el-link>'
  },
  {
    type: 'el-text',
    name: '文字',
    icon: 'Type',
    category: 'basic',
    tag: 'el-text',
    defaultProperties: [
      { name: 'content', type: 'string', value: '這是一段文字' },
      { name: 'type', type: 'select', value: 'default', options: ['default', 'primary', 'success', 'warning', 'danger', 'info'] },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'tag', type: 'select', value: 'span', options: ['span', 'p', 'b', 'i', 'u', 'sub', 'sup', 'del'] },
      { name: 'truncated', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-text :type="type" :size="size" :tag="tag" :truncated="truncated">{{content}}</el-text>'
  },
  {
    type: 'el-icon',
    name: '圖標',
    icon: 'Star',
    category: 'basic',
    tag: 'el-icon',
    defaultProperties: [
      { name: 'name', type: 'string', value: 'Star' },
      { name: 'size', type: 'string', value: '16px' },
      { name: 'color', type: 'string', value: '#409EFF' }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-icon :size="size" :color="color"><component :is="name" /></el-icon>'
  },
  {
    type: 'el-space',
    name: '間距',
    icon: 'Move',
    category: 'basic',
    tag: 'el-space',
    allowChildren: true,
    defaultProperties: [
      { name: 'direction', type: 'select', value: 'horizontal', options: ['horizontal', 'vertical'] },
      { name: 'size', type: 'select', value: 'small', options: ['small', 'default', 'large'] },
      { name: 'wrap', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-space :direction="direction" :size="size" :wrap="wrap">{{children}}</el-space>'
  },
  {
    type: 'el-divider',
    name: '分割線',
    icon: 'Minus',
    category: 'basic',
    tag: 'el-divider',
    defaultProperties: [
      { name: 'direction', type: 'select', value: 'horizontal', options: ['horizontal', 'vertical'] },
      { name: 'content', type: 'string', value: '' },
      { name: 'contentPosition', type: 'select', value: 'center', options: ['left', 'center', 'right'] }
    ],
    defaultStyles: { margin: '16px 0' },
    template: '<el-divider :direction="direction" :content-position="contentPosition">{{content}}</el-divider>'
  },

  // Form 組件
  {
    type: 'el-input',
    name: '輸入框',
    icon: 'Edit',
    category: 'form',
    tag: 'el-input',
    defaultProperties: [
      { name: 'placeholder', type: 'string', value: '請輸入' },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'clearable', type: 'boolean', value: false },
      { name: 'showPassword', type: 'boolean', value: false },
      { name: 'readonly', type: 'boolean', value: false },
      { name: 'type', type: 'select', value: 'text', options: ['text', 'textarea', 'password', 'email', 'url', 'number'] }
    ],
    defaultStyles: { width: '200px', margin: '5px' },
    template: '<el-input :type="type" :placeholder="placeholder" :size="size" :disabled="disabled" :clearable="clearable" :show-password="showPassword" :readonly="readonly" />'
  },
  {
    type: 'el-input-number',
    name: '數字輸入框',
    icon: 'Hash',
    category: 'form',
    tag: 'el-input-number',
    defaultProperties: [
      { name: 'min', type: 'number', value: 0 },
      { name: 'max', type: 'number', value: 100 },
      { name: 'step', type: 'number', value: 1 },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'controls', type: 'boolean', value: true }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-input-number :min="min" :max="max" :step="step" :size="size" :disabled="disabled" :controls="controls" />'
  },
  {
    type: 'el-select',
    name: '選擇器',
    icon: 'ChevronDown',
    category: 'form',
    tag: 'el-select',
    defaultProperties: [
      { name: 'placeholder', type: 'string', value: '請選擇' },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'clearable', type: 'boolean', value: false },
      { name: 'multiple', type: 'boolean', value: false },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'filterable', type: 'boolean', value: false }
    ],
    defaultStyles: { width: '200px', margin: '5px' },
    template: '<el-select :placeholder="placeholder" :size="size" :clearable="clearable" :multiple="multiple" :disabled="disabled" :filterable="filterable"><el-option label="選項1" value="1"/><el-option label="選項2" value="2"/><el-option label="選項3" value="3"/></el-select>'
  },
  {
    type: 'el-checkbox',
    name: '多選框',
    icon: 'Check',
    category: 'form',
    tag: 'el-checkbox',
    defaultProperties: [
      { name: 'label', type: 'string', value: '選項' },
      { name: 'checked', type: 'boolean', value: false },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'indeterminate', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-checkbox :model-value="checked" :disabled="disabled" :indeterminate="indeterminate">{{label}}</el-checkbox>'
  },
  {
    type: 'el-radio',
    name: '單選框',
    icon: 'Circle',
    category: 'form',
    tag: 'el-radio',
    defaultProperties: [
      { name: 'label', type: 'string', value: '選項' },
      { name: 'value', type: 'string', value: '1' },
      { name: 'disabled', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-radio :value="value" :disabled="disabled">{{label}}</el-radio>'
  },
  {
    type: 'el-switch',
    name: '開關',
    icon: 'ToggleLeft',
    category: 'form',
    tag: 'el-switch',
    defaultProperties: [
      { name: 'modelValue', type: 'boolean', value: false },
      { name: 'activeText', type: 'string', value: '' },
      { name: 'inactiveText', type: 'string', value: '' },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-switch :model-value="modelValue" :active-text="activeText" :inactive-text="inactiveText" :disabled="disabled" :size="size" />'
  },
  {
    type: 'el-slider',
    name: '滑塊',
    icon: 'SlidersHorizontal',
    category: 'form',
    tag: 'el-slider',
    defaultProperties: [
      { name: 'modelValue', type: 'number', value: 0 },
      { name: 'min', type: 'number', value: 0 },
      { name: 'max', type: 'number', value: 100 },
      { name: 'step', type: 'number', value: 1 },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'showStops', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '20px 5px' },
    template: '<el-slider :model-value="modelValue" :min="min" :max="max" :step="step" :disabled="disabled" :show-stops="showStops" />'
  },
  {
    type: 'el-rate',
    name: '評分',
    icon: 'Star',
    category: 'form',
    tag: 'el-rate',
    defaultProperties: [
      { name: 'modelValue', type: 'number', value: 0 },
      { name: 'max', type: 'number', value: 5 },
      { name: 'allowHalf', type: 'boolean', value: false },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'showText', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-rate :model-value="modelValue" :max="max" :allow-half="allowHalf" :disabled="disabled" :show-text="showText" />'
  },
  {
    type: 'el-color-picker',
    name: '顏色選擇器',
    icon: 'Palette',
    category: 'form',
    tag: 'el-color-picker',
    defaultProperties: [
      { name: 'modelValue', type: 'string', value: '#409EFF' },
      { name: 'showAlpha', type: 'boolean', value: false },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-color-picker :model-value="modelValue" :show-alpha="showAlpha" :disabled="disabled" :size="size" />'
  },
  {
    type: 'el-date-picker',
    name: '日期選擇器',
    icon: 'Calendar',
    category: 'form',
    tag: 'el-date-picker',
    defaultProperties: [
      { name: 'type', type: 'select', value: 'date', options: ['date', 'week', 'month', 'year', 'datetime', 'datetimerange', 'daterange'] },
      { name: 'placeholder', type: 'string', value: '選擇日期' },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'clearable', type: 'boolean', value: true }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-date-picker :type="type" :placeholder="placeholder" :size="size" :disabled="disabled" :clearable="clearable" />'
  },
  {
    type: 'el-time-picker',
    name: '時間選擇器',
    icon: 'Clock',
    category: 'form',
    tag: 'el-time-picker',
    defaultProperties: [
      { name: 'placeholder', type: 'string', value: '選擇時間' },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'clearable', type: 'boolean', value: true }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-time-picker :placeholder="placeholder" :size="size" :disabled="disabled" :clearable="clearable" />'
  },
  {
    type: 'el-upload',
    name: '上傳',
    icon: 'Upload',
    category: 'form',
    tag: 'el-upload',
    defaultProperties: [
      { name: 'action', type: 'string', value: '/upload' },
      { name: 'text', type: 'string', value: '點擊上傳' },
      { name: 'multiple', type: 'boolean', value: false },
      { name: 'disabled', type: 'boolean', value: false },
      { name: 'accept', type: 'string', value: '' }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-upload :action="action" :multiple="multiple" :disabled="disabled" :accept="accept"><el-button>{{text}}</el-button></el-upload>'
  },

  // Data 組件
  {
    type: 'el-table',
    name: '表格',
    icon: 'Table',
    category: 'data',
    tag: 'el-table',
    defaultProperties: [
      { name: 'data', type: 'string', value: '[{"name":"張三","address":"台北市信義區"},{"name":"李四","address":"台中市西屯區"},{"name":"王五","address":"高雄市前鎮區"}]' },
      { name: 'border', type: 'boolean', value: true },
      { name: 'stripe', type: 'boolean', value: true },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] }
    ],
    defaultStyles: { 
      margin: '10px', 
      maxWidth: '100%', 
      width: 'auto',
      overflow: 'auto',
      tableLayout: 'auto'
    },
    template: '<el-table :data="data" :border="border" :stripe="stripe" :size="size"><el-table-column prop="name" label="姓名" width="180"/><el-table-column prop="address" label="地址"/></el-table>'
  },
  {
    type: 'el-tag',
    name: '標籤',
    icon: 'Tag',
    category: 'data',
    tag: 'el-tag',
    defaultProperties: [
      { name: 'text', type: 'string', value: '標籤' },
      { name: 'type', type: 'select', value: 'primary', options: ['primary', 'success', 'info', 'warning', 'danger'] },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'closable', type: 'boolean', value: false },
      { name: 'round', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-tag :type="type" :size="size" :closable="closable" :round="round">{{text}}</el-tag>'
  },
  {
    type: 'el-progress',
    name: '進度條',
    icon: 'BarChart',
    category: 'data',
    tag: 'el-progress',
    defaultProperties: [
      { name: 'percentage', type: 'number', value: 50 },
      { name: 'type', type: 'select', value: 'line', options: ['line', 'circle', 'dashboard'] },
      { name: 'status', type: 'select', value: '', options: ['', 'success', 'exception', 'warning'] },
      { name: 'showText', type: 'boolean', value: true }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-progress :percentage="percentage" :type="type" :status="status" :show-text="showText" />'
  },
  {
    type: 'el-avatar',
    name: '頭像',
    icon: 'User',
    category: 'data',
    tag: 'el-avatar',
    defaultProperties: [
      { name: 'src', type: 'string', value: 'https://via.placeholder.com/100x100' },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'shape', type: 'select', value: 'circle', options: ['circle', 'square'] },
      { name: 'alt', type: 'string', value: '頭像' }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-avatar :src="src" :size="size" :shape="shape" :alt="alt" />'
  },
  {
    type: 'el-badge',
    name: '徽章',
    icon: 'Award',
    category: 'data',
    tag: 'el-badge',
    defaultProperties: [
      { name: 'value', type: 'string', value: '12' },
      { name: 'type', type: 'select', value: 'primary', options: ['primary', 'success', 'warning', 'danger', 'info'] },
      { name: 'hidden', type: 'boolean', value: false },
      { name: 'isDot', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-badge :value="value" :type="type" :hidden="hidden" :is-dot="isDot"><el-button>按鈕</el-button></el-badge>'
  },
  {
    type: 'el-card',
    name: '卡片',
    icon: 'CreditCard',
    category: 'data',
    tag: 'el-card',
    allowChildren: true,
    defaultProperties: [
      { name: 'header', type: 'string', value: '卡片標題' },
      { name: 'shadow', type: 'select', value: 'always', options: ['always', 'hover', 'never'] },
      { name: 'bodyStyle', type: 'string', value: '' }
    ],
    defaultStyles: { margin: '10px', minHeight: '100px' },
    template: '<el-card :header="header" :shadow="shadow" :body-style="bodyStyle">{{children}}</el-card>'
  },
  {
    type: 'el-collapse',
    name: '摺疊面板',
    icon: 'ChevronDown',
    category: 'data',
    tag: 'el-collapse',
    defaultProperties: [
      { name: 'accordion', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-collapse :accordion="accordion"><el-collapse-item title="面板1" name="1">內容1</el-collapse-item><el-collapse-item title="面板2" name="2">內容2</el-collapse-item></el-collapse>'
  },
  {
    type: 'el-image',
    name: '圖片',
    icon: 'Image',
    category: 'data',
    tag: 'el-image',
    defaultProperties: [
      { name: 'src', type: 'string', value: 'https://via.placeholder.com/300x200' },
      { name: 'alt', type: 'string', value: '圖片' },
      { name: 'fit', type: 'select', value: 'cover', options: ['fill', 'contain', 'cover', 'none', 'scale-down'] },
      { name: 'lazy', type: 'boolean', value: false }
    ],
    defaultStyles: { width: '300px', height: '200px', margin: '5px' },
    template: '<el-image :src="src" :alt="alt" :fit="fit" :lazy="lazy" />'
  },
  {
    type: 'el-empty',
    name: '空狀態',
    icon: 'FileX',
    category: 'data',
    tag: 'el-empty',
    defaultProperties: [
      { name: 'description', type: 'string', value: '暫無數據' },
      { name: 'imageSize', type: 'number', value: 200 }
    ],
    defaultStyles: { margin: '20px', padding: '40px' },
    template: '<el-empty :description="description" :image-size="imageSize" />'
  },

  // Navigation 組件
  {
    type: 'el-menu',
    name: '導航菜單',
    icon: 'Menu',
    category: 'navigation',
    tag: 'el-menu',
    defaultProperties: [
      { name: 'mode', type: 'select', value: 'vertical', options: ['horizontal', 'vertical'] },
      { name: 'collapse', type: 'boolean', value: false },
      { name: 'backgroundColor', type: 'string', value: '#ffffff' },
      { name: 'textColor', type: 'string', value: '#303133' }
    ],
    defaultStyles: { width: '200px', margin: '10px' },
    template: '<el-menu :mode="mode" :collapse="collapse" :background-color="backgroundColor" :text-color="textColor"><el-menu-item index="1">菜單項1</el-menu-item><el-menu-item index="2">菜單項2</el-menu-item></el-menu>'
  },
  {
    type: 'el-breadcrumb',
    name: '麵包屑',
    icon: 'ChevronRight',
    category: 'navigation',
    tag: 'el-breadcrumb',
    defaultProperties: [
      { name: 'separator', type: 'string', value: '/' }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-breadcrumb :separator="separator"><el-breadcrumb-item>首頁</el-breadcrumb-item><el-breadcrumb-item>欄目</el-breadcrumb-item><el-breadcrumb-item>內容</el-breadcrumb-item></el-breadcrumb>'
  },
  {
    type: 'el-dropdown',
    name: '下拉菜單',
    icon: 'ChevronDown',
    category: 'navigation',
    tag: 'el-dropdown',
    defaultProperties: [
      { name: 'text', type: 'string', value: '下拉菜單' },
      { name: 'trigger', type: 'select', value: 'hover', options: ['hover', 'click'] },
      { name: 'placement', type: 'select', value: 'bottom-end', options: ['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end'] }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-dropdown :trigger="trigger" :placement="placement"><span>{{text}}<el-icon><arrow-down /></el-icon></span><template #dropdown><el-dropdown-menu><el-dropdown-item>選項1</el-dropdown-item><el-dropdown-item>選項2</el-dropdown-item></el-dropdown-menu></template></el-dropdown>'
  },
  {
    type: 'el-tabs',
    name: '標籤頁',
    icon: 'Tabs',
    category: 'navigation',
    tag: 'el-tabs',
    defaultProperties: [
      { name: 'type', type: 'select', value: '', options: ['', 'card', 'border-card'] },
      { name: 'tabPosition', type: 'select', value: 'top', options: ['top', 'right', 'bottom', 'left'] },
      { name: 'closable', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-tabs :type="type" :tab-position="tabPosition" :closable="closable"><el-tab-pane label="標籤1" name="first">內容1</el-tab-pane><el-tab-pane label="標籤2" name="second">內容2</el-tab-pane></el-tabs>'
  },
  {
    type: 'el-steps',
    name: '步驟條',
    icon: 'GitBranch',
    category: 'navigation',
    tag: 'el-steps',
    defaultProperties: [
      { name: 'active', type: 'number', value: 0 },
      { name: 'direction', type: 'select', value: 'horizontal', options: ['horizontal', 'vertical'] },
      { name: 'alignCenter', type: 'boolean', value: false },
      { name: 'simple', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '20px' },
    template: '<el-steps :active="active" :direction="direction" :align-center="alignCenter" :simple="simple"><el-step title="步驟1" description="描述1"/><el-step title="步驟2" description="描述2"/><el-step title="步驟3" description="描述3"/></el-steps>'
  },

  // Feedback 組件
  {
    type: 'el-alert',
    name: '警告',
    icon: 'AlertTriangle',
    category: 'feedback',
    tag: 'el-alert',
    defaultProperties: [
      { name: 'title', type: 'string', value: '提示標題' },
      { name: 'type', type: 'select', value: 'info', options: ['success', 'warning', 'info', 'error'] },
      { name: 'description', type: 'string', value: '' },
      { name: 'closable', type: 'boolean', value: true },
      { name: 'showIcon', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-alert :title="title" :type="type" :description="description" :closable="closable" :show-icon="showIcon" />'
  },
  {
    type: 'el-loading',
    name: '加載',
    icon: 'Loader',
    category: 'feedback',
    tag: 'el-loading',
    allowChildren: true,
    defaultProperties: [
      { name: 'loading', type: 'boolean', value: true },
      { name: 'text', type: 'string', value: '加載中...' }
    ],
    defaultStyles: { margin: '10px', minHeight: '100px' },
    template: '<div v-loading="loading" :element-loading-text="text">{{children}}</div>'
  },
  {
    type: 'el-skeleton',
    name: '骨架屏',
    icon: 'Layout',
    category: 'feedback',
    tag: 'el-skeleton',
    defaultProperties: [
      { name: 'loading', type: 'boolean', value: true },
      { name: 'rows', type: 'number', value: 3 },
      { name: 'animated', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-skeleton :loading="loading" :rows="rows" :animated="animated"><template #default><div>真實內容</div></template></el-skeleton>'
  },
  {
    type: 'el-result',
    name: '結果',
    icon: 'CheckCircle',
    category: 'feedback',
    tag: 'el-result',
    defaultProperties: [
      { name: 'icon', type: 'select', value: 'success', options: ['success', 'warning', 'info', 'error'] },
      { name: 'title', type: 'string', value: '成功' },
      { name: 'subTitle', type: 'string', value: '請根據提示進行操作' }
    ],
    defaultStyles: { margin: '10px', padding: '40px' },
    template: '<el-result :icon="icon" :title="title" :sub-title="subTitle" />'
  },

  // Others 組件
  {
    type: 'el-backtop',
    name: '回到頂部',
    icon: 'ArrowUp',
    category: 'others',
    tag: 'el-backtop',
    defaultProperties: [
      { name: 'right', type: 'number', value: 40 },
      { name: 'bottom', type: 'number', value: 40 },
      { name: 'visibilityHeight', type: 'number', value: 200 }
    ],
    defaultStyles: { position: 'fixed' },
    template: '<el-backtop :right="right" :bottom="bottom" :visibility-height="visibilityHeight" />'
  },
  {
    type: 'el-watermark',
    name: '水印',
    icon: 'Eye',
    category: 'others',
    tag: 'el-watermark',
    allowChildren: true,
    defaultProperties: [
      { name: 'content', type: 'string', value: '水印文字' },
      { name: 'fontSize', type: 'number', value: 16 },
      { name: 'gap', type: 'string', value: '[100, 100]' }
    ],
    defaultStyles: { margin: '10px', minHeight: '200px' },
    template: '<el-watermark :content="content" :font-size="fontSize" :gap="gap">{{children}}</el-watermark>'
  },

  // 新增更多常用組件
  {
    type: 'el-cascader',
    name: '級聯選擇器',
    icon: 'TreePine',
    category: 'form',
    tag: 'el-cascader',
    defaultProperties: [
      { name: 'placeholder', type: 'string', value: '請選擇' },
      { name: 'size', type: 'select', value: 'default', options: ['large', 'default', 'small'] },
      { name: 'clearable', type: 'boolean', value: false },
      { name: 'disabled', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-cascader :placeholder="placeholder" :size="size" :clearable="clearable" :disabled="disabled" />'
  },
  {
    type: 'el-transfer',
    name: '穿梭框',
    icon: 'ArrowLeftRight',
    category: 'form',
    tag: 'el-transfer',
    defaultProperties: [
      { name: 'titles', type: 'string', value: '["列表1", "列表2"]' },
      { name: 'filterable', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-transfer :titles="titles" :filterable="filterable" />'
  },
  {
    type: 'el-tree',
    name: '樹形控制',
    icon: 'FileTree',
    category: 'data',
    tag: 'el-tree',
    defaultProperties: [
      { name: 'data', type: 'string', value: '[]' },
      { name: 'showCheckbox', type: 'boolean', value: false },
      { name: 'defaultExpandAll', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-tree :data="data" :show-checkbox="showCheckbox" :default-expand-all="defaultExpandAll" />'
  },
  {
    type: 'el-pagination',
    name: '分頁',
    icon: 'MoreHorizontal',
    category: 'navigation',
    tag: 'el-pagination',
    defaultProperties: [
      { name: 'total', type: 'number', value: 100 },
      { name: 'pageSize', type: 'number', value: 10 },
      { name: 'currentPage', type: 'number', value: 1 },
      { name: 'layout', type: 'string', value: 'prev, pager, next' }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-pagination :total="total" :page-size="pageSize" :current-page="currentPage" :layout="layout" />'
  },
  {
    type: 'el-affix',
    name: '固釘',
    icon: 'Pin',
    category: 'navigation',
    tag: 'el-affix',
    allowChildren: true,
    defaultProperties: [
      { name: 'offset', type: 'number', value: 0 },
      { name: 'position', type: 'select', value: 'top', options: ['top', 'bottom'] }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-affix :offset="offset" :position="position">{{children}}</el-affix>'
  },
  {
    type: 'el-calendar',
    name: '日曆',
    icon: 'Calendar',
    category: 'data',
    tag: 'el-calendar',
    defaultProperties: [
      { name: 'range', type: 'string', value: '[]' }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-calendar :range="range" />'
  },
  {
    type: 'el-carousel',
    name: '走馬燈',
    icon: 'Images',
    category: 'data',
    tag: 'el-carousel',
    defaultProperties: [
      { name: 'height', type: 'string', value: '150px' },
      { name: 'autoplay', type: 'boolean', value: true },
      { name: 'interval', type: 'number', value: 3000 }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-carousel :height="height" :autoplay="autoplay" :interval="interval"><el-carousel-item>項目1</el-carousel-item><el-carousel-item>項目2</el-carousel-item></el-carousel>'
  },
  {
    type: 'el-descriptions',
    name: '描述列表',
    icon: 'List',
    category: 'data',
    tag: 'el-descriptions',
    defaultProperties: [
      { name: 'title', type: 'string', value: '描述標題' },
      { name: 'column', type: 'number', value: 3 },
      { name: 'border', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-descriptions :title="title" :column="column" :border="border"><el-descriptions-item label="標籤1">內容1</el-descriptions-item><el-descriptions-item label="標籤2">內容2</el-descriptions-item></el-descriptions>'
  },
  {
    type: 'el-timeline',
    name: '時間線',
    icon: 'Clock',
    category: 'data',
    tag: 'el-timeline',
    defaultProperties: [
      { name: 'reverse', type: 'boolean', value: false }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-timeline :reverse="reverse"><el-timeline-item timestamp="2023-04-12 20:46">活動1</el-timeline-item><el-timeline-item timestamp="2023-04-03 20:46">活動2</el-timeline-item></el-timeline>'
  },
  {
    type: 'el-drawer',
    name: '抽屜',
    icon: 'PanelRight',
    category: 'feedback',
    tag: 'el-drawer',
    allowChildren: true,
    defaultProperties: [
      { name: 'title', type: 'string', value: '抽屜標題' },
      { name: 'modelValue', type: 'boolean', value: false },
      { name: 'direction', type: 'select', value: 'rtl', options: ['rtl', 'ltr', 'ttb', 'btt'] },
      { name: 'size', type: 'string', value: '30%' }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-drawer :title="title" :model-value="modelValue" :direction="direction" :size="size">{{children}}</el-drawer>'
  },
  {
    type: 'el-dialog',
    name: '對話框',
    icon: 'MessageSquare',
    category: 'feedback',
    tag: 'el-dialog',
    allowChildren: true,
    defaultProperties: [
      { name: 'title', type: 'string', value: '對話框標題' },
      { name: 'modelValue', type: 'boolean', value: false },
      { name: 'width', type: 'string', value: '50%' },
      { name: 'modal', type: 'boolean', value: true }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-dialog :title="title" :model-value="modelValue" :width="width" :modal="modal">{{children}}</el-dialog>'
  },
  {
    type: 'el-popover',
    name: '彈出框',
    icon: 'MessageCircle',
    category: 'feedback',
    tag: 'el-popover',
    allowChildren: true,
    defaultProperties: [
      { name: 'title', type: 'string', value: '標題' },
      { name: 'content', type: 'string', value: '彈出框內容' },
      { name: 'trigger', type: 'select', value: 'hover', options: ['click', 'hover', 'focus'] },
      { name: 'placement', type: 'select', value: 'top', options: ['top', 'bottom', 'left', 'right'] }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-popover :title="title" :content="content" :trigger="trigger" :placement="placement"><template #reference><el-button>觸發按鈕</el-button></template>{{children}}</el-popover>'
  },
  {
    type: 'el-tooltip',
    name: '文字提示',
    icon: 'Info',
    category: 'feedback',
    tag: 'el-tooltip',
    allowChildren: true,
    defaultProperties: [
      { name: 'content', type: 'string', value: '提示內容' },
      { name: 'placement', type: 'select', value: 'top', options: ['top', 'bottom', 'left', 'right'] },
      { name: 'effect', type: 'select', value: 'dark', options: ['dark', 'light'] }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-tooltip :content="content" :placement="placement" :effect="effect">{{children}}</el-tooltip>'
  },
  {
    type: 'el-popconfirm',
    name: '氣泡確認框',
    icon: 'HelpCircle',
    category: 'feedback',
    tag: 'el-popconfirm',
    allowChildren: true,
    defaultProperties: [
      { name: 'title', type: 'string', value: '確定要刪除嗎？' },
      { name: 'confirmButtonText', type: 'string', value: '確定' },
      { name: 'cancelButtonText', type: 'string', value: '取消' }
    ],
    defaultStyles: { margin: '5px' },
    template: '<el-popconfirm :title="title" :confirm-button-text="confirmButtonText" :cancel-button-text="cancelButtonText"><template #reference><el-button>刪除</el-button></template></el-popconfirm>'
  },
  {
    type: 'el-notification',
    name: '通知',
    icon: 'Bell',
    category: 'feedback',
    tag: 'el-notification',
    defaultProperties: [
      { name: 'title', type: 'string', value: '通知標題' },
      { name: 'message', type: 'string', value: '通知內容' },
      { name: 'type', type: 'select', value: 'info', options: ['success', 'warning', 'info', 'error'] }
    ],
    defaultStyles: { margin: '10px' },
    template: '<div @click="$notify({title: title, message: message, type: type})"><el-button>顯示通知</el-button></div>'
  },
  {
    type: 'el-statistic',
    name: '統計數值',
    icon: 'TrendingUp',
    category: 'data',
    tag: 'el-statistic',
    defaultProperties: [
      { name: 'title', type: 'string', value: '統計標題' },
      { name: 'value', type: 'number', value: 12345 },
      { name: 'precision', type: 'number', value: 0 },
      { name: 'prefix', type: 'string', value: '' },
      { name: 'suffix', type: 'string', value: '' }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-statistic :title="title" :value="value" :precision="precision" :prefix="prefix" :suffix="suffix" />'
  },
  {
    type: 'el-anchor',
    name: '錨點',
    icon: 'Anchor',
    category: 'navigation',
    tag: 'el-anchor',
    defaultProperties: [
      { name: 'direction', type: 'select', value: 'vertical', options: ['vertical', 'horizontal'] }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-anchor :direction="direction"><el-anchor-link href="#anchor1" title="錨點1"/><el-anchor-link href="#anchor2" title="錨點2"/></el-anchor>'
  },
  {
    type: 'el-page-header',
    name: '頁頭',
    icon: 'ArrowLeft',
    category: 'navigation',
    tag: 'el-page-header',
    defaultProperties: [
      { name: 'title', type: 'string', value: '頁面標題' },
      { name: 'content', type: 'string', value: '頁面描述' }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-page-header :title="title" :content="content" />'
  },
  {
    type: 'el-scrollbar',
    name: '滾動條',
    icon: 'ScrollText',
    category: 'basic',
    tag: 'el-scrollbar',
    allowChildren: true,
    defaultProperties: [
      { name: 'height', type: 'string', value: '200px' },
      { name: 'maxHeight', type: 'string', value: '' }
    ],
    defaultStyles: { margin: '10px' },
    template: '<el-scrollbar :height="height" :max-height="maxHeight">{{children}}</el-scrollbar>'
  },

  // Label 和文字標籤組件
  {
    type: 'label',
    name: '欄位標題',
    icon: 'FileText',
    category: 'form',
    tag: 'label',
    defaultProperties: [
      { name: 'text', type: 'string', value: '欄位標題' },
      { name: 'for', type: 'string', value: '' },
      { name: 'required', type: 'boolean', value: false },
      { name: 'display', type: 'select', value: 'block', options: ['block', 'inline-block', 'inline'] },
      { name: 'textAlign', type: 'select', value: 'left', options: ['left', 'center', 'right'] },
      { name: 'fontSize', type: 'string', value: '14px' },
      { name: 'fontWeight', type: 'select', value: '500', options: ['normal', 'bold', '500', '600'] },
      { name: 'color', type: 'color', value: '#606266' },
      { name: 'marginBottom', type: 'string', value: '5px' },
      { name: 'marginRight', type: 'string', value: '10px' },
      { name: 'minWidth', type: 'string', value: 'auto' }
    ],
    defaultStyles: { 
      margin: '5px 0',
      cursor: 'default'
      // 其他樣式現在由屬性動態生成，避免重複
    },
    template: '<label :for="for" :style="{fontSize: fontSize, fontWeight: fontWeight, color: color, marginBottom: marginBottom, marginRight: marginRight, minWidth: minWidth, display: display, textAlign: textAlign}">{{text}}<span v-if="required" style="color: #f56c6c; margin-left: 2px;">*</span></label>'
  },
  {
    type: 'field-label',
    name: '表單標籤',
    icon: 'Type',
    category: 'form',
    tag: 'span',
    defaultProperties: [
      { name: 'text', type: 'string', value: '表單標籤' },
      { name: 'required', type: 'boolean', value: false },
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
      // 移除重複的樣式，這些樣式現在由屬性動態生成
    },
    template: '<span :style="{fontSize: fontSize, fontWeight: fontWeight, color: color, marginBottom: marginBottom, marginRight: marginRight, minWidth: minWidth, display: display, textAlign: textAlign, verticalAlign: verticalAlign}">{{text}}<span v-if="required" style="color: #f56c6c; margin-left: 2px;">*</span></span>'
  },
  {
    type: 'span',
    name: '行內文字',
    icon: 'Type',
    category: 'basic',
    tag: 'span',
    defaultProperties: [
      { name: 'text', type: 'string', value: '行內文字' },
      { name: 'fontSize', type: 'string', value: '14px' },
      { name: 'fontWeight', type: 'select', value: 'normal', options: ['normal', 'bold', '500', '600'] },
      { name: 'color', type: 'string', value: '#333333' },
      { name: 'backgroundColor', type: 'string', value: 'transparent' }
    ],
    defaultStyles: { 
      margin: '2px'
      // fontSize 和 color 由屬性動態生成，避免重複
    },
    template: '<span :style="{fontSize: fontSize, fontWeight: fontWeight, color: color, backgroundColor: backgroundColor}">{{text}}</span>'
  },
  {
    type: 'h1',
    name: '標題 H1',
    icon: 'Heading1',
    category: 'basic',
    tag: 'h1',
    defaultProperties: [
      { name: 'text', type: 'string', value: '主標題' },
      { name: 'textAlign', type: 'select', value: 'left', options: ['left', 'center', 'right'] },
      { name: 'color', type: 'string', value: '#333333' },
      { name: 'marginBottom', type: 'string', value: '16px' }
    ],
    defaultStyles: { 
      margin: '0 0 16px 0',
      fontSize: '2em',
      fontWeight: 'bold'
      // color 由屬性動態生成，避免重複
    },
    template: '<h1 :style="{textAlign: textAlign, color: color, marginBottom: marginBottom}">{{text}}</h1>'
  },
  {
    type: 'h2',
    name: '標題 H2',
    icon: 'Heading2',
    category: 'basic',
    tag: 'h2',
    defaultProperties: [
      { name: 'text', type: 'string', value: '副標題' },
      { name: 'textAlign', type: 'select', value: 'left', options: ['left', 'center', 'right'] },
      { name: 'color', type: 'string', value: '#333333' },
      { name: 'marginBottom', type: 'string', value: '14px' }
    ],
    defaultStyles: { 
      margin: '0 0 14px 0',
      fontSize: '1.5em',
      fontWeight: 'bold',
      color: '#333333'
    },
    template: '<h2 :style="{textAlign: textAlign, color: color, marginBottom: marginBottom}">{{text}}</h2>'
  },
  {
    type: 'h3',
    name: '標題 H3',
    icon: 'Heading3',
    category: 'basic',
    tag: 'h3',
    defaultProperties: [
      { name: 'text', type: 'string', value: '小標題' },
      { name: 'textAlign', type: 'select', value: 'left', options: ['left', 'center', 'right'] },
      { name: 'color', type: 'string', value: '#333333' },
      { name: 'marginBottom', type: 'string', value: '12px' }
    ],
    defaultStyles: { 
      margin: '0 0 12px 0',
      fontSize: '1.17em',
      fontWeight: 'bold',
      color: '#333333'
    },
    template: '<h3 :style="{textAlign: textAlign, color: color, marginBottom: marginBottom}">{{text}}</h3>'
  },
  {
    type: 'p',
    name: '段落',
    icon: 'AlignLeft',
    category: 'basic',
    tag: 'p',
    defaultProperties: [
      { name: 'text', type: 'string', value: '這是一個段落文字。' },
      { name: 'textAlign', type: 'select', value: 'left', options: ['left', 'center', 'right', 'justify'] },
      { name: 'fontSize', type: 'string', value: '14px' },
      { name: 'lineHeight', type: 'string', value: '1.5' },
      { name: 'color', type: 'string', value: '#333333' },
      { name: 'marginBottom', type: 'string', value: '16px' }
    ],
    defaultStyles: { 
      margin: '0 0 16px 0'
      // fontSize, lineHeight, color 由屬性動態生成，避免重複
    },
    template: '<p :style="{textAlign: textAlign, fontSize: fontSize, lineHeight: lineHeight, color: color, marginBottom: marginBottom}">{{text}}</p>'
  }
]

/**
 * 所有元件定義的合併陣列
 * 將所有不同類別的元件整合在一起，供元件庫使用
 */
export const allComponents = [...layoutComponents, ...elementPlusComponents]