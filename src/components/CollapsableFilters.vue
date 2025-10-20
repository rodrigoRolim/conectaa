<template>
  <div>
    <header class="d-flex justify-content-between bg-light border rounded-top ps-2 pe-3 py-2">
      <b-button
        class="bg-light border-0 shadow-none gap-2 d-flex align-items-center"
        :class="visible ? null : 'collapsed'"
        :aria-expanded="visible ? 'true' : 'false'"
        aria-controls="collapse-4"
        variant="light"
        @click="toggleVisibility"
      >
        <Icon :size="0.825" :name="isIconOpen ? 'chevron-right' : 'chevron-down'"/><span class="fw-semibold">Filtros de pesquisa</span>
      </b-button>
      <div class="d-flex gap-3">
        <Dropdown class="d-inline-block" label="Favoritos" :options="favoritFilters" @select-item="selectFilter"/>
        <Dropdown class="d-inline-block" label="Mais filtros" :options="moreFilters" @select-item="selectFilter"/>
      </div>
    </header>
    <b-collapse id="collapse-4" v-model="visible" class="rounded-top-0">
      <b-card>
        <div class="d-flex flex-wrap gap-2" v-if="selectedFilters.length">
          <Tag v-for="filter in selectedFilters" :key="filter.id" :id="filter.id" :label="filter.label" @on-close-tag="removeFilter"/>
        </div>
        <div v-else>Nenhum filtro aplicado</div>
      </b-card>
    </b-collapse>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import Icon from './Icon.vue';
import Dropdown from './Dropdown.vue';
import Tag from './Tag.vue';

type SelectedItem = {
  id: number; label: string
}

const isIconOpen = ref(false)
const visible = ref(true)
const baseFilters = [
  { id: 0, label: 'resultantes', isFavorit: true }, 
  { id: 1, label: 'vassouras', isFavorit: true }, 
  { id: 2, label: 'panelas', isFavorit: false }, 
  { id: 3, label: 'mesas', isFavorit: false }
]
const moreFilters = computed(() => baseFilters.filter(baseFilter => !baseFilter.isFavorit))
const favoritFilters = computed(() => baseFilters.filter(baseFilter => baseFilter.isFavorit))
const selectedFilters = ref<SelectedItem[]>([])
function toggleVisibility() {
  visible.value = !visible.value
  isIconOpen.value = !isIconOpen.value
}

function selectFilter(filter: SelectedItem) {
  const alreadyHasSelectedFilter = selectedFilters.value.some(selectedFilter => selectedFilter.id === filter.id)
  if (selectedFilters.value.length !== 0 && alreadyHasSelectedFilter) return
  selectedFilters.value.push(filter)
}
function removeFilter(filterId: number) {
  selectedFilters.value = selectedFilters.value.filter(selectFilter => selectFilter.id !== filterId)
}
</script>
<style scoped>
:deep(.card) {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-top: none;
}
</style>