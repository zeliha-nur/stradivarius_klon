<script setup lang="ts">
interface Props {
  modelValue: number
  min?: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function decrease() {
  if (props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function increase() {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="inline-flex items-center border border-neutral-300 bg-white">
    <BaseButton variant="ghost" size="sm" :disabled="modelValue <= min" @click="decrease">
      -
    </BaseButton>
    <span class="px-3 text-sm font-medium min-w-[2.5rem] text-center">{{ modelValue }}</span>
    <BaseButton variant="ghost" size="sm" :disabled="modelValue >= max" @click="increase">
      +
    </BaseButton>
  </div>
</template>