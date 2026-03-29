<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import portfolioData from '../data/data.json'

const items = ref(portfolioData.items)
const isModalOpen = ref(false)
const currentIndex = ref(0)
const currentItem = computed(() => items.value[currentIndex.value])

const openModal = (index) => {
  currentIndex.value = index
  isModalOpen.value = true
  document.body.style.overflow = 'hidden' // モーダル開閉時の背景スクロール防止
}

const closeModal = () => {
  isModalOpen.value = false
  document.body.style.overflow = ''
}

const goNext = () => {
  if (currentIndex.value < items.value.length - 1) currentIndex.value++
}

const goPrev = () => {
  if (currentIndex.value > 0) currentIndex.value--
}

const handleKeydown = (e) => {
  if (!isModalOpen.value) return
  if (e.key === 'ArrowDown') { e.preventDefault(); goNext() }
  else if (e.key === 'ArrowUp') { e.preventDefault(); goPrev() }
  else if (e.key === 'Escape') closeModal()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div class="container mx-auto py-12 px-4 md:px-8 max-w-4xl">
    <h1 class="text-4xl font-extrabold mb-10 text-center text-teal-900 tracking-tight">
      Kaz's Portfolio
    </h1>
    
    <div class="flex justify-center mb-8">
      <div class="bg-white/30 backdrop-blur-md border border-white/50 p-1 rounded-full flex space-x-1 shadow-sm">
        <button class="px-6 py-2 rounded-full bg-white/70 shadow-sm text-teal-900 font-medium text-sm transition-all">すべて</button>
        <button class="px-6 py-2 rounded-full text-gray-600 hover:bg-white/40 font-medium text-sm transition-all">研究</button>
        <button class="px-6 py-2 rounded-full text-gray-600 hover:bg-white/40 font-medium text-sm transition-all">活動</button>
      </div>
    </div>

    <div class="flex flex-col gap-6">
      <div 
        v-for="(item, index) in items" 
        :key="item.id"
        @click="openModal(index)"
        class="group p-6 rounded-3xl cursor-pointer transition-all duration-300 bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] hover:bg-white/60 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] hover:-translate-y-1"
      >
        <div class="flex justify-between items-start mb-3">
          <h2 class="text-2xl font-bold text-gray-800">{{ item.title }}</h2>
          <span class="text-sm font-medium text-gray-500 bg-white/50 px-3 py-1 rounded-full">{{ item.period }}</span>
        </div>
        <div class="flex gap-2 mb-4">
          <span class="px-3 py-1 bg-teal-100/80 text-teal-800 text-xs font-semibold rounded-full">{{ item.orgKeyword }}</span>
          <span class="px-3 py-1 bg-rose-100/80 text-rose-800 text-xs font-semibold rounded-full">{{ item.skillKeyword }}</span>
        </div>
        <p class="text-gray-700 leading-relaxed">{{ item.shortDesc }}</p>
      </div>
    </div>

    <transition name="fade">
      <div 
        v-if="isModalOpen" 
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/20 backdrop-blur-lg"
        @click.self="closeModal"
      >
        <div class="bg-white/80 backdrop-blur-xl border border-white/60 rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative overflow-hidden">
          
          <button @click="closeModal" class="absolute top-5 right-5 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 text-gray-600 transition-colors">
            ✕
          </button>

          <transition name="fade" mode="out-in">
            <div :key="currentItem.id" class="p-8 md:p-12 overflow-y-auto flex flex-col h-full">
              
              <button @click="goPrev" :disabled="currentIndex === 0" class="mx-auto mb-6 p-2 text-gray-400 hover:text-teal-600 disabled:opacity-20 transition-colors">
                ▲ 前へ
              </button>

              <div class="text-center mb-8">
                <h2 class="text-3xl font-extrabold text-gray-900 mb-3">{{ currentItem.title }}</h2>
                <p class="text-gray-500 font-medium">{{ currentItem.period }}</p>
              </div>
              
              <div v-if="currentItem.imagePath && currentItem.imagePath !== ''" class="mb-8 rounded-2xl overflow-hidden bg-white/50 border border-white/50 p-4">
                <img :src="currentItem.imagePath" alt="" class="w-48 h-48 object-contain mx-auto drop-shadow-md" />
              </div>

              <div class="prose prose-teal max-w-none text-gray-800 leading-loose mb-8">
                <p>{{ currentItem.longDesc }}</p>
              </div>

              <!-- さらに詳しく見る ボタン -->
              <div v-if="currentItem.detailUrl" class="text-center mb-6">
                <RouterLink 
                  :to="currentItem.detailUrl"
                  class="inline-block px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  @click="closeModal"
                >
                  さらに詳しく見る
                </RouterLink>
              </div>

              <button @click="goNext" :disabled="currentIndex === items.length - 1" class="mx-auto mt-auto pt-8 p-2 text-gray-400 hover:text-teal-600 disabled:opacity-20 transition-colors">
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
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
