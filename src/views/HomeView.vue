<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import portfolioData from '../data/data.json'

const router = useRouter()
const route = useRoute()

const items = ref(portfolioData.items)
const currentTab = ref('all')

const filteredItems = computed(() => {
  if (currentTab.value === 'all') return items.value
  return items.value.filter(item => item.category === currentTab.value)
})

const isModalOpen = ref(false)
const currentIndex = ref(0)
const currentItem = computed(() => filteredItems.value[currentIndex.value])

const openModal = (index) => {
  currentIndex.value = index
  isModalOpen.value = true
  document.body.style.overflow = 'hidden' // モーダル開閉時の背景スクロール防止
  
  // URLにクエリパラメータを追加
  router.replace({ query: { ...route.query, card: filteredItems.value[index].id } })
}

const closeModal = () => {
  isModalOpen.value = false
  document.body.style.overflow = ''
  
  // URLからクエリパラメータを削除
  const newQuery = { ...route.query }
  delete newQuery.card
  router.replace({ query: newQuery })
}

const goNext = () => {
  if (currentIndex.value < filteredItems.value.length - 1) {
    currentIndex.value++
    router.replace({ query: { ...route.query, card: filteredItems.value[currentIndex.value].id } })
  }
}

const goPrev = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
    router.replace({ query: { ...route.query, card: filteredItems.value[currentIndex.value].id } })
  }
}

const handleKeydown = (e) => {
  if (!isModalOpen.value) return
  if (e.key === 'ArrowDown') { e.preventDefault(); goNext() }
  else if (e.key === 'ArrowUp') { e.preventDefault(); goPrev() }
  else if (e.key === 'Escape') closeModal()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  
  // URL直接アクセス時のモーダル自動オープンロジック
  if (route.query.card) {
    const targetId = route.query.card
    const foundItem = items.value.find(i => i.id === targetId)
    if (foundItem) {
      if (foundItem.category && currentTab.value !== foundItem.category && currentTab.value !== 'all') {
        currentTab.value = foundItem.category
      }
      const index = filteredItems.value.findIndex(i => i.id === targetId)
      if (index !== -1) {
        currentIndex.value = index
        isModalOpen.value = true
        document.body.style.overflow = 'hidden'
      }
    }
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="container mx-auto py-12 px-4 md:px-8 max-w-4xl min-h-screen">
    
    <!-- Hero Section -->
    <div class="py-16 text-center mb-6">
      <h1 class="text-3xl md:text-4xl lg:text-5xl font-extrabold text-teal-900 tracking-tight leading-tight mb-6 drop-shadow-sm">
        技術を用いた社会課題へのアプローチと、<br class="hidden md:block">最高のチームによる共創。
      </h1>
      <p class="text-lg md:text-xl text-teal-900/80 font-medium">
        名古屋工業大学 情報工学科 4年 / Kaz
      </p>
    </div>

    <!-- Segment Control (Tabs) -->
    <div class="flex justify-center mb-12">
      <div class="bg-white/20 backdrop-blur-xl border border-white/40 p-1.5 rounded-full flex space-x-1 shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
        <button 
          @click="currentTab = 'all'" 
          :class="currentTab === 'all' ? 'bg-white/70 shadow-sm text-teal-900' : 'text-gray-600 hover:bg-white/40'" 
          class="px-8 py-2.5 rounded-full font-bold text-sm transition-all duration-300"
        >
          すべて
        </button>
        <button 
          @click="currentTab = 'research'" 
          :class="currentTab === 'research' ? 'bg-white/70 shadow-sm text-teal-900' : 'text-gray-600 hover:bg-white/40'" 
          class="px-8 py-2.5 rounded-full font-bold text-sm transition-all duration-300"
        >
          研究
        </button>
        <button 
          @click="currentTab = 'activity'" 
          :class="currentTab === 'activity' ? 'bg-white/70 shadow-sm text-teal-900' : 'text-gray-600 hover:bg-white/40'" 
          class="px-8 py-2.5 rounded-full font-bold text-sm transition-all duration-300"
        >
          活動
        </button>
      </div>
    </div>

    <div class="flex flex-col gap-8">
      <div 
        v-for="(item, index) in filteredItems" 
        :key="item.id"
        @click="openModal(index)"
        class="group p-8 rounded-3xl cursor-pointer transition-all duration-500 bg-gradient-to-br from-white/50 to-white/20 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(255,255,255,0.1)] hover:from-white/60 hover:to-white/30 hover:shadow-[0_8px_32px_rgba(255,255,255,0.2)] hover:-translate-y-1"
      >
        <div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
          <h2 class="text-2xl font-bold text-gray-800 tracking-tight">{{ item.title }}</h2>
          <span class="text-sm font-semibold text-teal-800 bg-white/50 px-4 py-1.5 rounded-full shadow-sm whitespace-nowrap">{{ item.period }}</span>
        </div>
        <div class="flex gap-3 mb-6 flex-wrap">
          <span class="px-3.5 py-1.5 bg-orange-100/50 backdrop-blur-sm border border-orange-200/50 text-orange-900 text-xs font-bold rounded-full shadow-sm">{{ item.orgKeyword }}</span>
          <span class="px-3.5 py-1.5 bg-amber-100/50 backdrop-blur-sm border border-amber-200/50 text-amber-900 text-xs font-bold rounded-full shadow-sm">{{ item.skillKeyword }}</span>
        </div>
        <p class="text-gray-700 leading-relaxed font-medium">{{ item.shortDesc }}</p>
      </div>
    </div>

    <!-- Liquid Glass Modal -->
    <transition name="fade">
      <div 
        v-if="isModalOpen" 
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-white/10 backdrop-blur-md"
        @click.self="closeModal"
      >
        <div class="bg-white/40 backdrop-blur-3xl border border-white/60 rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative overflow-hidden">
          
          <button @click="closeModal" class="absolute top-5 right-5 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 backdrop-blur-sm text-gray-700 transition-colors shadow-sm">
            ✕
          </button>

          <transition name="fade" mode="out-in">
            <div :key="currentItem.id" class="p-8 md:p-12 overflow-y-auto flex flex-col h-full">
              
              <button @click="goPrev" :disabled="currentIndex === 0" class="mx-auto mb-6 p-2 text-gray-500 hover:text-orange-600 disabled:opacity-30 transition-colors font-bold text-sm">
                ▲ 前へ
              </button>

              <div class="text-center mb-8">
                <h2 class="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">{{ currentItem.title }}</h2>
                <div class="inline-block px-4 py-1.5 bg-white/60 backdrop-blur-md rounded-full border border-white/60 shadow-sm text-gray-700 font-medium text-sm">
                  {{ currentItem.period }}
                </div>
              </div>
              
              <div v-if="currentItem.imagePath" class="mb-10 rounded-2xl overflow-hidden bg-white/30 border border-white/50 p-4 shadow-inner backdrop-blur-sm">
                <img :src="currentItem.imagePath" alt="" class="w-full max-w-sm object-contain mx-auto drop-shadow-xl rounded-xl" />
              </div>

              <div class="prose prose-teal max-w-none text-gray-800 leading-loose mb-10 font-medium">
                <p>{{ currentItem.longDesc }}</p>
              </div>

              <!-- さらに詳しく見る ボタン -->
              <div v-if="currentItem.detailUrl" class="text-center mb-6">
                <RouterLink 
                  :to="currentItem.detailUrl"
                  class="inline-block px-10 py-3.5 bg-gradient-to-r from-orange-400 to-amber-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 font-bold rounded-full border border-white/20"
                  @click="closeModal"
                >
                  さらに詳しく見る
                </RouterLink>
              </div>

              <button @click="goNext" :disabled="currentIndex === filteredItems.length - 1" class="mx-auto mt-auto pt-8 p-2 text-gray-500 hover:text-orange-600 disabled:opacity-30 transition-colors font-bold text-sm">
                ▼ 次へ
              </button>

            </div>
          </transition>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
/* 軽量なクロスフェードアニメーション */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
