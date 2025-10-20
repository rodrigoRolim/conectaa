<template>
  <div class="d-flex flex-column">
    <div class="d-flex w-100 justify-content-end mb-4">
      <Dropdown :options="assetOptions" :label="labelAssetsDropdow" size="md" @select-item="selectAsset"/>
    </div>
    <b-table
      class="patrimony-table"
      thead-class="bg-light"
      :items="assets"
      :fields="fields"
      hover
      responsive
      stacked="md"
      show-empty
      small
      :per-page="perPage"
      :current-page="currentPage"
      variant="light"
    >
      <template #cell(collapsor)="row">
        <button class="collapsor" @click="toggleDetails(row.toggleDetails)">
          <i class="bi" :class="{ 'bi-chevron-right': !isDetailsShowsUp, 'bi-chevron-down': isDetailsShowsUp }" style="font-size: 0.825rem"></i>
        </button>
      </template>
      <template #row-details>
        <div class="d-flex flex-column justify-content-center align-items-start px-5 py-4 gap-2">
          <p class="gap-2 details"><strong>Data de Aquisição:</strong><span>12/09/2021</span></p>
          <p class="gap-2 details"><strong>Bem relacionável:</strong><span>Sim</span></p>
        </div>
      </template>
      <template #cell(aggregated)="row">
        <b-badge variant="light" class="fw-normal border rounded-1">{{ row.value }}</b-badge>
      </template>
      <template #cell(status)="row">
        <b-badge variant="success" class="fw-normal bg-transparent border border-success text-success rounded-1">{{ row.value }}</b-badge>
      </template>
      <template #cell(options)>
        <i class="bi bi-three-dots-vertical"></i>
      </template>
    </b-table>
    <div class="d-flex w-100 gap-5 justify-content-end">
      <Dropdown :options="perPageOptions" :label="labelPerPageDropdown" size="sm" @select-item="selectPerPage"/>
      <Pagination :current-page="currentPage" :total-pages="totalPages" @update-page="updatePage"/>
      <label class="d-flex gap-2">
        Ir para:
        <input type="text" id="input-page" name="input-page" class="input-page border rounded-1" style="width: 50px" @beforeinput="preventNonDigits" @keydown="goToPage" />
      </label>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import Pagination from './Pagination.vue'
import Dropdown from './Dropdown.vue'
import { assets } from '../db';
import type { Option } from '../type';

// interface Props {
//  perPage: number;
//  selectedAsset: Option;
//  currentPage: number;
//  fields: Record<string, unknown>[]
//   }

// defineProps<Props>()

const perPage = ref(5)
const selectedAsset = ref<Option>({ id: 1, label: 'Relatorios' })
const currentPage = ref(1)
const totalPages = computed(() => Math.ceil(assets.length / perPage.value))
const isDetailsShowsUp = ref(false)
const fields = [
  { key: 'collapsor', label: '' },
  { key: 'aggregated', label: 'Agregado', thClass: 'text-start', tdClass: 'text-start', thStyle: { width: '90px' } },
  { key: 'registration_number', label: 'Tombamento', thClass: 'text-start', tdClass: 'text-start', thStyle: { width: '120px' } },
  { key: 'smap_registration', label: 'Tombamento SMAP', thClass: 'text-start', tdClass: 'text-start', thStyle: { width: '190px' } },
  { key: 'number', label: 'Número', thClass: 'text-start', tdClass: 'text-start', thStyle: { width: '150px' } },
  { key: 'main_item', label: 'Item Principal', thClass: 'text-start', tdClass: 'text-start', thStyle: { width: '400px' } },
  { key: 'acquisition_value', label: 'Valor de Aquisição', thClass: 'text-end', tdClass: 'text-end' },
  { key: 'status', label: 'Situação', thClass: 'text-start', tdClass: 'text-start' },
  { key: 'options', label: 'Opções', thClass: 'text-start', tdClass: 'text-end' },
]


const perPageOptions: Option[] = [{ id: 1, label: '1' }, { id: 2, label: '2' }, { id: 3, label: '3' }]
const assetOptions = [{ id: 1, label: 'Relatorios' }]
const labelPerPageDropdown = computed(() => `${perPage.value} / página`)
const labelAssetsDropdow = computed(() => `${selectedAsset.value.label}`)
function updatePage(page: number) {
  currentPage.value = page
}
function preventNonDigits(e: InputEvent) {
  if (e.data && /\D/.test(e.data)) {
    e.preventDefault()
  }
}
function goToPage(e: KeyboardEvent) {
  const input = e.target as HTMLInputElement | null;
  if (!input) return
  const page = Number(input.value)
  if (e.key === 'Enter' && Number.isInteger(page) && page >= 1 && page <= totalPages.value) {
    updatePage(page)
    input.value = ''
  }
}
function selectPerPage(option: Option) {
  perPage.value = option.id
}
function selectAsset(option: Option) {
  selectedAsset.value = option
}
function toggleDetails(toggle: () => void) {
  isDetailsShowsUp.value = !isDetailsShowsUp.value
  toggle()
}
</script>
<style scoped>
.patrimony-table {
  width: 100%;
}
.patrimony-table :deep(thead tr th) {
  background-color: #f8f9fa;
}
.patrimony-table .details {
  font-size: 0.8rem;
  margin-bottom: 0;
}
.patrimony-table .input-page {
  min-width: 20px;
  width: 20px;
}
:deep(td) {
  vertical-align: middle;
}
.collapsor {
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f8f9fa;
  border: 1px solid darkgray;
  width: 16px;
  height: 18px;
  border-radius: 2px;
}
</style>