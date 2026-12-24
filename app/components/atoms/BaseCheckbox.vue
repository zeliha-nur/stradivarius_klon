<script setup lang="ts">
interface Props {
  modelValue: boolean
  label?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  label: '',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>

<template>
  <label class="inline-flex items-center gap-2 text-sm cursor-pointer select-none" :class="disabled && 'opacity-50 cursor-not-allowed'">
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      class="w-4 h-4 accent-black border-neutral-300"
      @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    >
    <span v-if="label">{{ label }}</span>
    <slot v-else />
  </label>
</template>