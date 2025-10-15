import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'bootstrap/dist/css/bootstrap.min.css'

// 簡單的測試頁面
const app = createApp({
  template: `
    <div style="padding: 20px">
      <h2>Bootstrap Grid 測試</h2>
      
      <h3>1. 純 HTML Bootstrap Grid (應該水平排列)</h3>
      <div class="container" style="border: 2px solid red; padding: 10px; margin: 10px 0;">
        <div class="row" style="border: 2px solid blue; margin: 5px 0;">
          <div class="col-6" style="border: 2px solid green; padding: 10px;">
            純 HTML Col-6 第一個
          </div>
          <div class="col-6" style="border: 2px solid green; padding: 10px;">
            純 HTML Col-6 第二個
          </div>
        </div>
      </div>

      <h3>2. 使用內聯樣式強制 (應該水平排列)</h3>
      <div class="container" style="border: 2px solid red; padding: 10px; margin: 10px 0;">
        <div class="row" style="border: 2px solid blue; margin: 5px 0; display: flex; flex-wrap: wrap; margin-left: -0.75rem; margin-right: -0.75rem;">
          <div class="col-6" style="border: 2px solid green; padding: 10px; flex: 0 0 auto; width: 50%; padding-left: 0.75rem; padding-right: 0.75rem;">
            內聯樣式 Col-6 第一個
          </div>
          <div class="col-6" style="border: 2px solid green; padding: 10px; flex: 0 0 auto; width: 50%; padding-left: 0.75rem; padding-right: 0.75rem;">
            內聯樣式 Col-6 第二個
          </div>
        </div>
      </div>
    </div>
  `
})

app.use(ElementPlus)
app.mount('#app')