<template>
  <i :class="`bi bi-${name}`" :style="{ fontSize: size + 'rem' }"></i>
</template>
<script setup lang="ts">
interface Props {
  size: number;
  name: string;
}
defineProps<Props>()
</script>