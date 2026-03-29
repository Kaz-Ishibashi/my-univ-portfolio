# 1_base_design_sample.md

## Tailwind cssデザイン（+ shadcn-vue）

### サイト全体の背景設定

```css
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import portfolioData from '../data/data.json'

const items = ref(portfolioData.items)
const isModalOpen = ref(false)
const currentIndex = ref(0)
const currentItem = computed(() => items.value[currentIndex.value])

const openModal = (index) => {
  currentIndex.value = index
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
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
        class="group p-6 rounded-3xl cursor-pointer transition-all duration-300
               bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)]
               hover:bg-white/60 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] hover:-translate-y-1"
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
        <div class="bg-white/70 backdrop-blur-xl border border-white/60 rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative overflow-hidden">
          
          <button @click="closeModal" class="absolute top-5 right-5 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 text-gray-600 transition-colors">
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
              
              <div class="mb-8 rounded-2xl overflow-hidden bg-white/50 border border-white/50 p-4">
                <img :src="currentItem.imagePath" alt="" class="w-48 h-48 object-contain mx-auto drop-shadow-md" />
              </div>

              <div class="prose prose-teal max-w-none text-gray-800 leading-loose">
                <p>{{ currentItem.longDesc }}</p>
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
```

### ガラスデザインと軽量アニメーション

```css
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import portfolioData from '../data/data.json'

const items = ref(portfolioData.items)
const isModalOpen = ref(false)
const currentIndex = ref(0)
const currentItem = computed(() => items.value[currentIndex.value])

const openModal = (index) => {
  currentIndex.value = index
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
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
        class="group p-6 rounded-3xl cursor-pointer transition-all duration-300
               bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)]
               hover:bg-white/60 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] hover:-translate-y-1"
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
        <div class="bg-white/70 backdrop-blur-xl border border-white/60 rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative overflow-hidden">
          
          <button @click="closeModal" class="absolute top-5 right-5 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 text-gray-600 transition-colors">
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
              
              <div class="mb-8 rounded-2xl overflow-hidden bg-white/50 border border-white/50 p-4">
                <img :src="currentItem.imagePath" alt="" class="w-48 h-48 object-contain mx-auto drop-shadow-md" />
              </div>

              <div class="prose prose-teal max-w-none text-gray-800 leading-loose">
                <p>{{ currentItem.longDesc }}</p>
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
```

## タイルデザインページ（メインページ）

### データ用JSON例

スキーマは以下のものと同様のものとする．

```json
{
  "items": [
    {
      "id": "research-parkinson",
      "title": "神経変性疾患の音声スクリーニング研究",
      "period": "2024.04 - 2026.02",
      "orgKeyword": "世界を良い方に変革する",
      "skillKeyword": "Machine Learning (Python)",
      "shortDesc": "発話音声を用いたパーキンソン病等の簡易スクリーニング手法の研究。",
      "longDesc": "ここに詳細なアプローチや、解決した課題、苦労した点などを記述します。改行も可能です。",
      "imagePath": "/hero.png"
    },
    {
      "id": "activity-peer-support",
      "title": "ピアサポートチームでの学生支援",
      "period": "2023.04 - Present",
      "orgKeyword": "心理的安全と最高の仲間",
      "skillKeyword": "Team Building",
      "shortDesc": "名工大ピアサポートにて、新入生支援やイベント企画を主導。",
      "longDesc": "チームの心理的安全性を高めるためにどのような工夫をしたか、イベント成功までのプロセスを記述します。",
      "imagePath": "/hero.png"
    },
    {
      "id": "activity-tedx",
      "title": "TEDxNagoyaU 共同代表",
      "period": "2024.08 - 2025.07",
      "orgKeyword": "協働・共創・献身",
      "skillKeyword": "Leadership",
      "shortDesc": "大規模なカンファレンスイベントの企画・運営を共同代表として牽引。",
      "longDesc": "多様なメンバーをまとめ上げ、ひとつのビジョンに向かって共創した経験について記述します。",
      "imagePath": "/hero.png"
    }
  ]
}
```

### 画面遷移ロジック

```vue
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import portfolioData from '../data/data.json'

// 1. JSONデータの読み込み
const items = ref(portfolioData.items)

// 2. モーダル（詳細画面）の状態管理
const isModalOpen = ref(false)
const currentIndex = ref(0)

// 現在選択されているカードのデータを取得
const currentItem = computed(() => items.value[currentIndex.value])

// モーダルを開く処理
const openModal = (index) => {
  currentIndex.value = index
  isModalOpen.value = true
}

// モーダルを閉じる処理
const closeModal = () => {
  isModalOpen.value = false
}

// 3. 縦方向の遷移ロジック（次へ / 前へ）
const goNext = () => {
  if (currentIndex.value < items.value.length - 1) {
    currentIndex.value++
  }
}

const goPrev = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

// 4. キーボード操作のサポート（上下矢印キーとEscキー）
const handleKeydown = (e) => {
  if (!isModalOpen.value) return
  
  if (e.key === 'ArrowDown') {
    e.preventDefault() // スクロールを防ぐ
    goNext()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    goPrev()
  } else if (e.key === 'Escape') {
    closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="container mx-auto py-10 px-4">
    <h1 class="text-3xl font-bold mb-8 text-center">Portfolio</h1>
    
    <div class="flex flex-col gap-4 max-w-2xl mx-auto">
      <div 
        v-for="(item, index) in items" 
        :key="item.id"
        @click="openModal(index)"
        class="p-6 border rounded-xl cursor-pointer hover:shadow-lg transition-all bg-white/50 backdrop-blur-sm"
      >
        <div class="flex justify-between items-center mb-2">
          <h2 class="text-xl font-semibold">{{ item.title }}</h2>
          <span class="text-sm text-gray-500">{{ item.period }}</span>
        </div>
        <div class="flex gap-2 mb-3">
          <span class="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded-full">{{ item.orgKeyword }}</span>
          <span class="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">{{ item.skillKeyword }}</span>
        </div>
        <p class="text-gray-700">{{ item.shortDesc }}</p>
      </div>
    </div>

    <div 
      v-if="isModalOpen" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-md transition-opacity"
      @click.self="closeModal"
    >
      <div class="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col relative">
        
        <button @click="closeModal" class="absolute top-4 right-4 text-gray-400 hover:text-gray-800">
          ✕
        </button>

        <button 
          @click="goPrev" 
          :disabled="currentIndex === 0"
          class="mx-auto mb-4 p-2 text-gray-400 hover:text-teal-600 disabled:opacity-30 transition-colors"
        >
          ▲ 前のプロジェクト
        </button>

        <div class="text-center mb-6">
          <h2 class="text-3xl font-bold mb-2">{{ currentItem.title }}</h2>
          <p class="text-gray-500">{{ currentItem.period }}</p>
        </div>
        
        <div class="mb-6">
          <img :src="currentItem.imagePath" alt="" class="w-32 h-32 object-contain mx-auto bg-gray-50 rounded-lg p-2" />
        </div>

        <div class="prose max-w-none text-gray-800">
          <p>{{ currentItem.longDesc }}</p>
        </div>

        <button 
          @click="goNext" 
          :disabled="currentIndex === items.length - 1"
          class="mx-auto mt-8 p-2 text-gray-400 hover:text-teal-600 disabled:opacity-30 transition-colors"
        >
          ▼ 次のプロジェクト
        </button>
      </div>
    </div>
  </div>
</template>
```
