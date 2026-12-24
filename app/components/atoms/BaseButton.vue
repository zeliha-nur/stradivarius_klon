<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="inline-flex items-center justify-center font-medium transition-colors rounded-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[
      variant === 'primary' && 'bg-black text-white hover:bg-neutral-800',
      variant === 'secondary' && 'bg-neutral-100 text-black hover:bg-neutral-200',
      variant === 'outline' && 'border border-black text-black hover:bg-black hover:text-white',
      variant === 'ghost' && 'text-black hover:bg-neutral-100',
      size === 'sm' && 'px-3 py-1.5 text-xs',
      size === 'md' && 'px-5 py-2.5 text-sm',
      size === 'lg' && 'px-7 py-3.5 text-base'
    ]"
  >
    <slot />
  </button>
</template>