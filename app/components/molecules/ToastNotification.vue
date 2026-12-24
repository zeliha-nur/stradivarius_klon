<script setup lang="ts">
interface Props {
  message: string
  type?: 'success' | 'error' | 'info'
}

withDefaults(defineProps<Props>(), {
  type: 'info'
})

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <div
    class="flex items-center justify-between gap-3 px-4 py-3 text-sm shadow-lg border min-w-[240px]"
    :class="[
      type === 'success' && 'bg-emerald-950 text-white border-emerald-800',
      type === 'error' && 'bg-red-950 text-white border-red-800',
      type === 'info' && 'bg-black text-white border-neutral-800'
    ]"
    role="status"
  >
    <span>{{ message }}</span>
    <button type="button" class="text-xs opacity-75 hover:opacity-100 cursor-pointer" @click="emit('close')">
      ✕
    </button>
  </div>
</template>