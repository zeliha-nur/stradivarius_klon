<script setup lang="ts">
interface Props {
  forId?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  forId: undefined,
  required: false
})
</script>

<template>
  <label :for="forId" class="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1.5">
    <slot />
    <span v-if="required" class="text-red-500 ml-0.5">*</span>
  </label>
</template>