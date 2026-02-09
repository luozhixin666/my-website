<template>
  <div class="home-page">
    <div class="container">
      <!-- 头部标题 -->
      <header class="header animate-slide-in-up">
        <h1 class="title">
          <span class="title-gradient">MBTI</span>
          <span class="title-text">人格测试</span>
        </h1>
        <p class="subtitle">探索你的16型人格,了解真实的自己</p>
      </header>

      <!-- 测试卡片列表 -->
      <div class="test-grid">
        <el-card 
          v-for="(test, index) in availableTests" 
          :key="test.id"
          class="test-card animate-slide-in-up"
          :style="{
            animationDelay: `${index * 0.1}s`,
            '--card-gradient': test.color
          }"
          shadow="hover"
          @click="startTest(test)"
        >
          <div class="card-content">
            <div class="card-icon">{{ test.icon }}</div>
            <h2 class="card-title">{{ test.name }}</h2>
            <p class="card-description">{{ test.description }}</p>
            
            <div class="card-meta">
              <div class="meta-item">
                <el-icon><Clock /></el-icon>
                <span>{{ test.estimatedTime }}</span>
              </div>
              <div class="meta-item">
                <el-icon><Document /></el-icon>
                <span>{{ test.questionCount }}题</span>
              </div>
            </div>

            <el-button 
              type="primary" 
              size="large" 
              class="start-button"
              :disabled="!test.enabled"
            >
              <span v-if="test.enabled">开始测试</span>
              <span v-else>即将推出</span>
              <el-icon class="ml-2"><ArrowRight /></el-icon>
            </el-button>
          </div>
        </el-card>
      </div>

      <!-- 底部说明 -->
      <footer class="footer animate-fade-in">
        <p>本测试基于 Myers-Briggs Type Indicator (MBTI) 理论</p>
        <p class="footer-note">测试结果仅供参考,不代表绝对的性格定义</p>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { testList } from '@/utils/testData'
import { Clock, Document, ArrowRight } from '@element-plus/icons-vue'

const router = useRouter()
const availableTests = ref(testList)

const startTest = (test) => {
  if (test.enabled) {
    router.push(`/test/${test.id}`)
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  position: relative;
  z-index: 1;
}

.container {
  max-width: 1200px;
  width: 100%;
}

.header {
  text-align: center;
  margin-bottom: 60px;
}

.title {
  font-size: clamp(2.5rem, 8vw, 4.5rem);
  font-weight: 300;
  margin-bottom: 20px;
  font-family: 'Crimson Pro', serif;
  letter-spacing: -0.02em;
}

.title-gradient {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
}

.title-text {
  color: var(--color-text-primary);
  margin-left: 0.3em;
}

.subtitle {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  font-weight: 300;
  letter-spacing: 0.02em;
}

.test-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.test-card {
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: var(--border-radius-lg);
  position: relative;
  overflow: hidden;
}

.test-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--card-gradient);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.test-card:hover::before {
  transform: scaleX(1);
}

.test-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(168, 85, 247, 0.2);
}

.test-card:hover .card-icon {
  transform: scale(1.1) rotate(5deg);
}

.card-content {
  padding: 20px;
}

.card-icon {
  font-size: 4rem;
  margin-bottom: 20px;
  transition: transform 0.3s ease;
  filter: drop-shadow(0 4px 12px rgba(168, 85, 247, 0.3));
}

.card-title {
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 12px;
}

.card-description {
  font-size: 1rem;
  color: var(--color-text-secondary);
  margin-bottom: 24px;
  line-height: 1.6;
}

.card-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 24px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--border-radius-sm);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
}

.meta-item .el-icon {
  color: var(--color-primary);
}

.start-button {
  width: 100%;
  height: 50px;
  font-size: 1.1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.ml-2 {
  margin-left: 8px;
}

.footer {
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.8;
}

.footer-note {
  font-size: 0.85rem;
  margin-top: 8px;
  opacity: 0.7;
}

@media (max-width: 768px) {
  .test-grid {
    grid-template-columns: 1fr;
  }
  
  .title {
    font-size: 2.5rem;
  }
  
  .header {
    margin-bottom: 40px;
  }
}
</style>
