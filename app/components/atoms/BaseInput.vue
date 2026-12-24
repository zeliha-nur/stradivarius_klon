<script setup lang="ts">
interface Props {
  modelValue: string
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number'
  placeholder?: string
  disabled?: boolean
  error?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false,
  error: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <input
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    class="w-full px-3 py-2 text-sm border outline-none transition-colors bg-white disabled:bg-neutral-100"
    :class="error ? 'border-red-500 focus:border-red-600' : 'border-neutral-300 focus:border-black'"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  >
</template>