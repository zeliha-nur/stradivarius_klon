<script setup lang="ts">
interface Props {
  label: string
  variant?: 'dark' | 'red' | 'light'
}

withDefaults(defineProps<Props>(), {
  variant: 'dark'
})
</script>

<template>
  <span class="base-badge" :class="`variant-${variant}`">
    {{ label }}
  </span>
</template>

<style scoped>
.base-badge {
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  padding: 3px 6px;
  line-height: 1;
  text-transform: uppercase;
}

.variant-dark {
  background: #000000;
  color: #ffffff;
}

.variant-red {
  background: #e60023;
  color: #ffffff;
}

.variant-light {
  background: #f3f3f3;
  color: #111111;
}
</style>