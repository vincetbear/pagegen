<template>
  <div class="debug-container">
    <h3>Bootstrap Grid 調試</h3>
    <div class="container" style="border: 2px solid red; padding: 10px;">
      <div class="row" style="border: 2px solid blue; margin: 5px 0;">
        <div class="col-6" style="border: 2px solid green; padding: 10px; min-height: 50px;">
          第一列 (col-6)
        </div>
        <div class="col-6" style="border: 2px solid green; padding: 10px; min-height: 50px;">
          第二列 (col-6)
        </div>
      </div>
    </div>
    
    <h3>使用組件渲染</h3>
    <div class="container" style="border: 2px solid red; padding: 10px;">
      <div class="row" style="border: 2px solid blue; margin: 5px 0;">
        <ComponentRenderer
          v-for="component in testComponents"
          :key="component.id"
          :component="component"
          @select="() => {}"
          @delete="() => {}"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComponentRenderer from './PageBuilder/ComponentRenderer.vue'
import type { ComponentData } from '@/types'

const testComponents = ref<ComponentData[]>([
  {
    id: 'test-col-1',
    type: 'col-6',
    name: '半寬列 (6/12)',
    tag: 'div',
    properties: [],
    styles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    children: []
  },
  {
    id: 'test-col-2',
    type: 'col-6',
    name: '半寬列 (6/12)',
    tag: 'div',
    properties: [],
    styles: {
      padding: '10px',
      minHeight: '50px',
      border: '1px solid #28a745'
    },
    children: []
  }
])
</script>

<style scoped>
.debug-container {
  padding: 20px;
}
</style>