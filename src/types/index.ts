/**
 * TypeScript 型別定義
 * =====================
 * 定義頁面建構器中使用的所有資料結構和介面
 * 確保類型安全和程式碼的可維護性
 * 
 * @author AI Assistant
 * @version 1.0
 * @since 2024
 */

/**
 * 元件屬性介面
 * 定義元件可配置屬性的結構
 */
export interface ComponentProperty {
  name: string                                                                     // 屬性名稱
  type: 'string' | 'number' | 'boolean' | 'color' | 'select' | 'range'          // 屬性類型
  value: any                                                                      // 屬性值
  options?: string[]                                                              // 選項列表（用於 select 類型）
  min?: number                                                                    // 最小值（用於 number/range 類型）
  max?: number                                                                    // 最大值（用於 number/range 類型）
  step?: number                                                                   // 步進值（用於 number/range 類型）
}

/**
 * 元件資料介面
 * 定義運行時元件實例的完整資料結構
 */
export interface ComponentData {
  id: string                                                                      // 唯一識別碼
  type: string                                                                    // 元件類型
  name: string                                                                    // 顯示名稱
  tag: string                                                                     // HTML 標籤
  content?: string                                                                // 文字內容（可選）
  properties: ComponentProperty[]                                                 // 可配置屬性列表
  children?: ComponentData[]                                                      // 子元件陣列（可選）
  styles: Record<string, any>                                                     // CSS 樣式物件
  allowChildren?: boolean                                                         // 是否允許包含子元件
}

/**
 * 元件定義介面
 * 定義元件類型的模板和預設配置
 */
export interface ComponentDefinition {
  type: string                                                                    // 元件類型識別碼
  name: string                                                                    // 顯示名稱
  icon: string                                                                    // 圖示名稱
  category: 'layout' | 'form' | 'display' | 'navigation' | 'basic' | 'data' | 'feedback' | 'others' // 分類
  tag: string                                                                     // 預設 HTML 標籤
  defaultProperties: ComponentProperty[]                                          // 預設屬性配置
  defaultStyles: Record<string, any>                                              // 預設樣式配置
  allowChildren?: boolean                                                         // 是否允許子元件
  template?: string                                                               // HTML 模板（可選）
}

/**
 * 專案介面
 * 定義專案的完整資料結構，用於保存和載入
 */
export interface Project {
  id: string                                                                      // 專案唯一識別碼
  name: string                                                                    // 專案名稱
  description?: string                                                            // 專案描述（可選）
  components: ComponentData[]                                                     // 專案中的所有元件
  styles: string                                                                  // 專案自定義樣式
  createdAt: Date                                                                 // 創建時間
  updatedAt: Date                                                                 // 最後更新時間
}

/**
 * 匯出選項介面
 * 定義代碼匯出時的配置選項
 */
export interface ExportOptions {
  format: 'html' | 'vue' | 'react'                                              // 匯出格式
  includeStyles: boolean                                                          // 是否包含樣式
  minify: boolean                                                                 // 是否壓縮代碼
}