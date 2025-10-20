<template>
  <b-dropdown class="border rounded-1 bg-white" variant="light" :size="size"  menu-class="dropdown-menu-end dropdown-sm" boundary="viewport">
    <template #button-content>
      {{ label }} <i class="bi bi-chevron-down"></i>
    </template>
    <b-dropdown-item v-for="option in options" :key="option.id" @click="selectItem(option)">{{ option.label }}</b-dropdown-item>
  </b-dropdown>
</template>
<script lang="ts" setup>
import type { BaseSize } from 'bootstrap-vue-next'
import type { Option } from '../type'


interface Props {
  label: string
  options: Option[]
  selected?: number
  size?: keyof BaseSize
}
interface Events {
  (e: 'select-item', value: Option): void
}

withDefaults(defineProps<Props>(), {
  size: 'md'
})
const emits = defineEmits<Events>()

function selectItem(item: Option) {
  emits('select-item', item)
}
</script>
<style scoped>
:deep(.dropdown-toggle::after) {
  display: none;
}
:deep(.dropdown-toggle,
.dropdown-toggle:focus,
.dropdown-toggle:hover,
.dropdown-toggle:active) {
  background-color: #fcfcfc !important; /* mesma cor do botão */
  border-color: #f8f9fa !important;
  box-shadow: none !important;
}

/* Remove a seta padrão */
.dropdown-toggle::after {
  display: none;
}

</style>