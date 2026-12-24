<script setup lang="ts">
interface Props {
  sizes: string[]
  modelValue: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [size: string]
}>()
</script>

<template>
  <div class="flex items-center gap-2 flex-wrap">
    <button
      v-for="size in sizes"
      :key="size"
      type="button"
      class="px-3 py-1.5 text-xs border transition-colors cursor-pointer"
      :class="modelValue === size ? 'bg-black text-white border-black' : 'bg-white text-black border-neutral-300 hover:border-black'"
      @click="emit('update:modelValue', size)"
    >
      {{ size }}
    </button>
  </div>
</template>