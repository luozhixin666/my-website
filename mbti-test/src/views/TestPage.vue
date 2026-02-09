<template>
  <div class="test-page">
    <div class="container">
      <!-- 顶部进度条 -->
      <div class="progress-section animate-slide-in-up">
        <div class="progress-info">
          <span class="progress-text">问题 {{ currentQuestionIndex + 1 }} / {{ questions.length }}</span>
          <span class="progress-percentage">{{ progressPercentage }}%</span>
        </div>
        <el-progress 
          :percentage="progressPercentage" 
          :show-text="false"
          :stroke-width="8"
          color="#a855f7"
        />
      </div>

      <!-- 题目卡片 -->
      <transition name="question-fade" mode="out-in">
        <el-card 
          :key="currentQuestion.id" 
          class="question-card animate-slide-in-up"
          shadow="always"
        >
          <div class="question-header">
            <div class="question-number">第 {{ currentQuestionIndex + 1 }} 题</div>
            <div class="dimension-badge" :style="{ background: dimensionColors[currentQuestion.dimension] }">
              {{ dimensionNames[currentQuestion.dimension] }}
            </div>
          </div>
          
          <h2 class="question-text">{{ currentQuestion.question }}</h2>
          
          <div class="options-container">
            <el-radio-group 
              v-model="answers[currentQuestion.id]" 
              size="large"
              @change="handleAnswerChange"
            >
              <el-radio-button 
                v-for="option in currentQuestion.options" 
                :key="option.value"
                :label="option.value"
                class="option-button"
              >
                {{ option.label }}
              </el-radio-button>
            </el-radio-group>
          </div>
        </el-card>
      </transition>

      <!-- 导航按钮 -->
      <div class="navigation animate-fade-in">
        <el-button 
          size="large" 
          @click="previousQuestion"
          :disabled="currentQuestionIndex === 0"
        >
          <el-icon><ArrowLeft /></el-icon>
          上一题
        </el-button>
        
        <el-button 
          v-if="currentQuestionIndex < questions.length - 1"
          type="primary" 
          size="large" 
          @click="nextQuestion"
          :disabled="!answers[currentQuestion.id]"
        >
          下一题
          <el-icon><ArrowRight /></el-icon>
        </el-button>
        
        <el-button 
          v-else
          type="primary" 
          size="large" 
          @click="submitTest"
          :disabled="!isTestComplete"
        >
          查看结果
          <el-icon><Check /></el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { mbtiQuestions } from '@/utils/testData'
import { getFullMBTIType, validateAnswers } from '@/utils/mbtiLogic'
import { ArrowLeft, ArrowRight, Check } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const questions = ref(mbtiQuestions)
const currentQuestionIndex = ref(0)
const answers = ref({})

const dimensionNames = {
  'EI': '外向/内向',
  'SN': '感觉/直觉',
  'TF': '思考/情感',
  'JP': '判断/知觉'
}

const dimensionColors = {
  'EI': 'linear-gradient(135deg, #a855f7, #3b82f6)',
  'SN': 'linear-gradient(135deg, #06b6d4, #10b981)',
  'TF': 'linear-gradient(135deg, #ec4899, #f59e0b)',
  'JP': 'linear-gradient(135deg, #8b5cf6, #ec4899)'
}

const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])

const progressPercentage = computed(() => {
  return Math.round(((currentQuestionIndex.value + 1) / questions.value.length) * 100)
})

const isTestComplete = computed(() => {
  return validateAnswers(answers.value, questions.value.length)
})

const handleAnswerChange = () => {
  // 自动跳转到下一题
  setTimeout(() => {
    if (currentQuestionIndex.value < questions.value.length - 1) {
      nextQuestion()
    }
  }, 300)
}

const nextQuestion = () => {
  if (currentQuestionIndex.value < questions.value.length - 1) {
    currentQuestionIndex.value++
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const previousQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const submitTest = () => {
  if (!isTestComplete.value) {
    ElMessage.warning('请完成所有题目后再提交')
    return
  }

  const mbtiType = getFullMBTIType(answers.value)
  router.push(`/result/${mbtiType}`)
}

onMounted(() => {
  // 检查是否有有效的测试ID
  const testId = route.params.testId
  if (testId !== 'mbti') {
    router.push('/')
  }
})
</script>

<style scoped>
.test-page {
  min-height: 100vh;
  padding: 40px 20px;
  position: relative;
  z-index: 1;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.progress-section {
  margin-bottom: 40px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.progress-text {
  font-size: 1rem;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.progress-percentage {
  font-size: 1.25rem;
  color: var(--color-primary);
  font-weight: 600;
}

.question-card {
  padding: 40px;
  margin-bottom: 30px;
  border-radius: var(--border-radius-lg);
  min-height: 400px;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.question-number {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  font-weight: 500;
}

.dimension-badge {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  color: white;
}

.question-text {
  font-size: 1.75rem;
  font-weight: 500;
  color: var(--color-text-primary);
  margin-bottom: 40px;
  line-height: 1.5;
  font-family: 'Noto Sans SC', sans-serif;
}

.options-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.option-button {
  width: 100%;
  height: auto !important;
  min-height: 60px;
  padding: 20px !important;
  text-align: left;
  font-size: 1rem !important;
  line-height: 1.5 !important;
  white-space: normal !important;
}

.navigation {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.navigation .el-button {
  flex: 1;
  height: 50px;
  font-size: 1rem;
}

.question-fade-enter-active,
.question-fade-leave-active {
  transition: all 0.3s ease;
}

.question-fade-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.question-fade-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

@media (max-width: 768px) {
  .question-card {
    padding: 24px;
  }
  
  .question-text {
    font-size: 1.4rem;
  }
  
  .navigation {
    flex-direction: column;
  }
}
</style>
