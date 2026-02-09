<template>
  <div class="result-page" v-if="personalityInfo">
    <div class="container">
      <!-- 头部结果卡片 -->
      <el-card class="result-header animate-slide-in-up" shadow="always">
        <div class="result-title-section">
          <div class="personality-icon">{{ personalityInfo.emoji }}</div>
          <div class="title-content">
            <h1 class="personality-type">{{ personalityInfo.fullType }}</h1>
            <h2 class="personality-name">{{ personalityInfo.name }}</h2>
            <p class="personality-subtitle">{{ personalityInfo.subtitle }}</p>
          </div>
        </div>
        
        <div class="traits-container">
          <div 
            v-for="trait in personalityInfo.traits" 
            :key="trait"
            class="trait-badge"
            :style="{ background: personalityInfo.color }"
          >
            {{ trait }}
          </div>
        </div>
      </el-card>

      <!-- Identity (A/T) 说明卡片 -->
      <el-card class="identity-card animate-slide-in-up" shadow="hover">
        <div class="identity-header">
          <h3>{{ personalityInfo.identity.title }}</h3>
          <div 
            class="identity-badge"
            :class="personalityInfo.identity.type === 'A' ? 'assertive' : 'turbulent'"
          >
            {{ personalityInfo.identity.type === 'A' ? '自信型' : '敏感型' }}
          </div>
        </div>
        <p class="identity-description">{{ personalityInfo.identity.description }}</p>
      </el-card>

      <!-- 人格描述 -->
      <el-card class="description-card animate-slide-in-up" shadow="hover">
        <h3 class="section-title">
          <el-icon><InfoFilled /></el-icon>
          人格概述
        </h3>
        <p class="description-text">{{ personalityInfo.description }}</p>
      </el-card>

      <!-- 优势与劣势 -->
      <div class="strengths-weaknesses">
        <el-card class="strength-card animate-slide-in-up" shadow="hover">
          <h3 class="section-title">
            <el-icon><StarFilled /></el-icon>
            性格优势
          </h3>
          <ul class="list">
            <li v-for="(strength, index) in personalityInfo.strengths" :key="index">
              {{ strength }}
            </li>
          </ul>
        </el-card>

        <el-card class="weakness-card animate-slide-in-up" shadow="hover">
          <h3 class="section-title">
            <el-icon><WarningFilled /></el-icon>
            发展空间
          </h3>
          <ul class="list">
            <li v-for="(weakness, index) in personalityInfo.weaknesses" :key="index">
              {{ weakness }}
            </li>
          </ul>
        </el-card>
      </div>

      <!-- 职业建议 -->
      <el-card class="career-card animate-slide-in-up" shadow="hover">
        <h3 class="section-title">
          <el-icon><Briefcase /></el-icon>
          适合的职业
        </h3>
        <div class="career-tags">
          <div 
            v-for="(career, index) in personalityInfo.career" 
            :key="index"
            class="career-tag"
          >
            {{ career }}
          </div>
        </div>
      </el-card>

      <!-- 人际关系 -->
      <el-card class="relationship-card animate-slide-in-up" shadow="hover">
        <h3 class="section-title">
          <el-icon><User /></el-icon>
          人际关系
        </h3>
        <p class="description-text">{{ personalityInfo.relationships }}</p>
      </el-card>

      <!-- 生活建议 -->
      <el-card class="advice-card animate-slide-in-up" shadow="hover">
        <h3 class="section-title">
          <el-icon><Tickets /></el-icon>
          成长建议
        </h3>
        <p class="description-text">{{ personalityInfo.lifeAdvice }}</p>
      </el-card>

      <!-- 底部操作按钮 -->
      <div class="actions animate-fade-in">
        <el-button size="large" @click="retakeTest">
          <el-icon><RefreshLeft /></el-icon>
          重新测试
        </el-button>
        <el-button type="primary" size="large" @click="shareResult">
          <el-icon><Share /></el-icon>
          分享结果
        </el-button>
      </div>

      <!-- 免责声明 -->
      <div class="disclaimer animate-fade-in">
        <p>本测试结果基于 MBTI 理论,仅供参考</p>
        <p>人格是复杂且多维的,不应被单一测试完全定义</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getPersonalityInfo } from '@/utils/personalityData'
import { InfoFilled, StarFilled, WarningFilled, Briefcase, User, Tickets, RefreshLeft, Share } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const personalityInfo = ref(null)

const retakeTest = () => {
  router.push('/test/mbti')
}

const shareResult = () => {
  const shareText = `我的MBTI人格类型是 ${personalityInfo.value.fullType} - ${personalityInfo.value.name}!`
  
  if (navigator.share) {
    navigator.share({
      title: 'MBTI测试结果',
      text: shareText,
      url: window.location.href
    }).catch(() => {
      copyToClipboard(shareText)
    })
  } else {
    copyToClipboard(shareText)
  }
}

const copyToClipboard = (text) => {
  navigator.clipboard.writeText(text).then(() => {
    ElMessage.success('结果已复制到剪贴板!')
  }).catch(() => {
    ElMessage.error('复制失败,请手动复制')
  })
}

onMounted(() => {
  const type = route.params.type
  if (!type) {
    router.push('/')
    return
  }

  const info = getPersonalityInfo(type)
  if (!info) {
    ElMessage.error('无效的人格类型')
    router.push('/')
    return
  }

  personalityInfo.value = info
})
</script>

<style scoped>
.result-page {
  min-height: 100vh;
  padding: 40px 20px;
  position: relative;
  z-index: 1;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
}

.result-header {
  padding: 40px;
  margin-bottom: 30px;
  border-radius: var(--border-radius-lg);
  text-align: center;
}

.result-title-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
}

.personality-icon {
  font-size: 6rem;
  margin-bottom: 20px;
  filter: drop-shadow(0 8px 24px rgba(168, 85, 247, 0.4));
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.personality-type {
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 12px;
  font-family: 'Crimson Pro', serif;
}

.personality-name {
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 8px;
}

.personality-subtitle {
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  font-weight: 300;
}

.traits-container {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.trait-badge {
  padding: 10px 20px;
  border-radius: 20px;
  color: white;
  font-weight: 500;
  font-size: 0.95rem;
}

.identity-card {
  padding: 30px;
  margin-bottom: 30px;
  border-radius: var(--border-radius-lg);
}

.identity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.identity-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.identity-badge {
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 500;
  font-size: 0.9rem;
}

.identity-badge.assertive {
  background: linear-gradient(135deg, #10b981, #06b6d4);
  color: white;
}

.identity-badge.turbulent {
  background: linear-gradient(135deg, #ec4899, #f59e0b);
  color: white;
}

.identity-description {
  color: var(--color-text-secondary);
  line-height: 1.8;
  font-size: 1rem;
}

.description-card,
.career-card,
.relationship-card,
.advice-card {
  padding: 30px;
  margin-bottom: 30px;
  border-radius: var(--border-radius-lg);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 20px;
}

.section-title .el-icon {
  color: var(--color-primary);
  font-size: 1.4rem;
}

.description-text {
  color: var(--color-text-secondary);
  line-height: 1.8;
  font-size: 1rem;
}

.strengths-weaknesses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.strength-card,
.weakness-card {
  padding: 30px;
  border-radius: var(--border-radius-lg);
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.list li {
  padding: 12px 0;
  padding-left: 28px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  position: relative;
}

.list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--color-primary);
  font-size: 1.5rem;
  line-height: 1.2;
}

.career-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.career-tag {
  padding: 12px 20px;
  background: rgba(168, 85, 247, 0.1);
  border: 1px solid rgba(168, 85, 247, 0.3);
  border-radius: 12px;
  color: var(--color-text-primary);
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.career-tag:hover {
  background: rgba(168, 85, 247, 0.2);
  transform: translateY(-2px);
}

.actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-bottom: 40px;
}

.actions .el-button {
  min-width: 160px;
  height: 50px;
  font-size: 1rem;
}

.disclaimer {
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.85rem;
  line-height: 1.8;
  opacity: 0.7;
}

@media (max-width: 768px) {
  .result-header {
    padding: 24px;
  }
  
  .personality-type {
    font-size: 2.5rem;
  }
  
  .personality-name {
    font-size: 1.5rem;
  }
  
  .strengths-weaknesses {
    grid-template-columns: 1fr;
  }
  
  .actions {
    flex-direction: column;
  }
  
  .actions .el-button {
    width: 100%;
  }
}
</style>
