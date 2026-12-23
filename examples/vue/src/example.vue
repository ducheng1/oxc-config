<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'

defineOptions({
  name: 'Counter',
})

const props = defineProps<{
  prevCount: number
}>()

const emits = defineEmits<{
  update: [count: number]
}>()

const count = ref(0)
const doubleCount = computed(() => count.value * 2)

async function updateCount() {
  await nextTick()
}
</script>

<template>
  <div>
    <button class="counter" @click="count++">Count is {{ count }}</button>
    <span>{{ doubleCount }}</span>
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
