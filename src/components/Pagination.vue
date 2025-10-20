<template>
  <div class="flex-row d-flex gap-2">
   <button class="rounded-1" @click="prevPage" style="width: 30px; height: 30px;"><i class="bi bi-chevron-left" style="font-size: 0.825rem"></i></button>
   <button 
      v-for="page in visiblePages"
      class="border rounded-1" :class="{ 'bg-transparent border-0': page === DOTS_CODE, 'border-2 border-info': currentPage === page }"
      style="width: 30px; height: 30px;"
      @click="setCurrentPage(page)"
    >
      {{ page === DOTS_CODE ? '...' : page }}
    </button>
    <button class="rounded-1" @click="nextPage" style="width: 30px; height: 30px;">
      <i class="bi bi-chevron-right" style="font-size: 0.825rem"></i>
    </button>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  currentPage: number;
  totalPages: number;
}

interface Events {
  (e: 'update-page', page: number): void;
}
const props = withDefaults(defineProps<Props>(), {
  currentPage: 1,
  totalPages: 1
})

const emits = defineEmits<Events>()
const DOTS_CODE = -1
const MAX_VISIBLE_PAGES = 5
const OFFSET_BEFORE_CURRENT = 3 // número de páginas antes da página atual
const MIN_PAGE_THRESHOLD = 4 // ponto em que o deslocamento começa a acontecer

const visiblePages = computed(() => {
  const pages: number[] = []

  const isSmallSet = props.totalPages <= MAX_VISIBLE_PAGES
  const isNearOrAtEnd = props.currentPage >= props.totalPages - 1
  const isTruncated = !isSmallSet && !isNearOrAtEnd

  const startPage: number = (() => {
    if (isNearOrAtEnd) return props.totalPages - MAX_VISIBLE_PAGES + 1
    if (props.currentPage > MIN_PAGE_THRESHOLD) return props.currentPage - OFFSET_BEFORE_CURRENT
    return 1
  })()

  const basePageArray = Array.from(
    { length: MAX_VISIBLE_PAGES },
    (_, i) => Math.min(startPage + i, props.totalPages)
  )

  if (isTruncated) {
    const truncatedPageArray = [
      ...basePageArray.slice(0, MAX_VISIBLE_PAGES - 1), // [0, 4)
      DOTS_CODE, // -1 representa os dots ... simbolo
      props.totalPages
    ]

    pages.push(...truncatedPageArray)
  } else {
    pages.push(...basePageArray)
  }

  return pages
})

function nextPage() {
  emits('update-page', Math.min(props.currentPage + 1, props.totalPages))
}
function prevPage() {
  emits('update-page', Math.max(props.currentPage - 1, 1))
}
function setCurrentPage(page: number) {
  emits('update-page', page)
}
</script>
