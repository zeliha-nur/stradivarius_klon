<script setup lang="ts">
interface Props {
  label: string
  modelValue: string
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number'
  placeholder?: string
  error?: string
  required?: boolean
  id?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  error: '',
  required: false,
  id: undefined
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="flex flex-col">
    <BaseLabel :for-id="id" :required="required">{{ label }}</BaseLabel>
    <BaseInput
      :model-value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :error="Boolean(error)"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <p v-if="error" class="mt-1 text-xs text-red-600">{{ error }}</p>
  </div>
</template>