<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div>
    <button class="counter" @click="count++">Count is {{ count }}</button>
  </div>
</template>

<style lang="scss" scoped>
.counter {
  cursor: pointer;
  border: none;
  outline: none;
  border-radius: 6px;
  padding: 4px 8px;
  background-color: #1677ff;
  color: white;
}
</style>
