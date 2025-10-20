<template>
  <span class="tag d-flex gap-2 align-items-center bg-light px-2 rounded" :data-id="id">
    {{ label }} <Icon name="x-circle-fill" @click="closeTag(id)" :size="0.825"/>
  </span>
</template>
<script lang="ts" setup>
import Icon from './Icon.vue';
interface Props {
  label: string;
  id: number;
}
interface Events {
  (e: 'on-close-tag', id: number): void
}
defineProps<Props>()
const emits = defineEmits<Events>()

function closeTag(id: number) {
  emits('on-close-tag', id)
}
</script>
<style scoped>
.tag {
  width: fit-content
}
</style>