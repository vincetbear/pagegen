/**
 * 鍵盤快捷鍵 Composable
 * =======================
 * 提供頁面建構器的鍵盤快捷鍵功能，包括：
 * - Ctrl/Cmd + Z: 撤銷操作
 * - Ctrl/Cmd + Y / Ctrl/Cmd + Shift + Z: 重做操作  
 * - Delete: 刪除選中的元件
 * - Escape: 取消選擇元件
 * 
 * 使用 Vue 3 Composition API 實現，自動處理事件監聽器的掛載和卸載
 * 會自動避免在輸入框等可編輯元素中觸發快捷鍵
 * 
 * @author AI Assistant
 * @version 1.0
 * @since 2024
 */

import { onMounted, onUnmounted } from 'vue'
import { usePageBuilderStore } from '@/stores/pageBuilder'

/**
 * 鍵盤快捷鍵 Hook
 * 註冊並管理頁面建構器的鍵盤快捷鍵
 * 
 * @returns 包含設置和清理函數的物件
 */
export function useKeyboardShortcuts() {
  const store = usePageBuilderStore()

  /**
   * 鍵盤按下事件處理器
   * 處理各種快捷鍵組合並執行對應的操作
   * 
   * @param event 鍵盤事件物件
   */
  function handleKeydown(event: KeyboardEvent) {
    // 確保不在輸入框或可編輯元素中觸發快捷鍵
    const target = event.target as HTMLElement
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
      return
    }

    // Ctrl/Cmd + Z - 撤銷操作
    if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
      event.preventDefault()
      store.undo()
    }

    // Ctrl/Cmd + Y 或 Ctrl/Cmd + Shift + Z - 重做操作
    if ((event.ctrlKey || event.metaKey) && (event.key === 'y' || (event.key === 'z' && event.shiftKey))) {
      event.preventDefault()
      store.redo()
    }

    // Delete - 刪除當前選中的元件
    if (event.key === 'Delete' && store.selectedComponentId) {
      event.preventDefault()
      store.removeComponent(store.selectedComponentId)
    }

    // Escape - 取消選擇當前元件
    if (event.key === 'Escape') {
      event.preventDefault()
      store.selectComponent(null)
    }

    // Ctrl/Cmd + A - 防止意外全選（暫時禁用）
    if ((event.ctrlKey || event.metaKey) && event.key === 'a') {
      event.preventDefault()
    }
  }

  // 元件掛載時註冊鍵盤事件監聽器
  onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
  })

  // 元件卸載時移除鍵盤事件監聽器，避免記憶體洩漏
  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
  })

  return {
    handleKeydown                                                                 // 暴露事件處理器供測試使用
  }
}