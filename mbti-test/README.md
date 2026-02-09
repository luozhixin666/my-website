# MBTI 人格测试网站

一个现代化、美观的 MBTI 人格测试 Web 应用,使用 Vue 3 + Element Plus 构建。

## ✨ 特性

- 🎨 **精美设计**: 采用渐变色和流畅动画,提供优雅的用户体验
- 📱 **响应式布局**: 完美适配桌面端和移动端
- 🧠 **专业测试**: 基于 MBTI 理论的 60 道题目,包含 A/T (Assertive/Turbulent) 细分
- 🎯 **详细结果**: 16 种人格类型的深度解析,包括优势、劣势、职业建议等
- 🔄 **模块化设计**: 易于扩展,可以添加更多心理测试

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 生产构建

```bash
npm run build
```

## 📁 项目结构

```
mbti-test/
├── src/
│   ├── views/              # 页面组件
│   │   ├── HomePage.vue    # 首页 - 测试选择
│   │   ├── TestPage.vue    # 测试页 - 答题界面
│   │   └── ResultPage.vue  # 结果页 - 显示人格类型
│   ├── components/         # 公共组件
│   ├── utils/             # 工具函数
│   │   ├── testData.js    # 测试题目数据
│   │   ├── mbtiLogic.js   # MBTI 计算逻辑
│   │   └── personalityData.js  # 人格类型数据
│   ├── router/            # 路由配置
│   │   └── index.js
│   ├── styles/            # 全局样式
│   │   └── global.css
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── index.html             # HTML 模板
├── vite.config.js         # Vite 配置
└── package.json           # 项目配置
```

## 🎯 功能说明

### 首页 (HomePage.vue)
- 展示可用的心理测试列表
- 模块化设计,支持增量添加新测试
- 美观的卡片展示,包含测试信息和预估时间

### 测试页 (TestPage.vue)
- 60 道精心设计的题目
- 实时进度显示
- 平滑的题目切换动画
- 自动保存答案

### 结果页 (ResultPage.vue)
- 显示 MBTI 类型 (如 INFJ-T)
- 人格概述和特质标签
- A/T 身份特质说明
- 优势与发展空间分析
- 职业建议
- 人际关系指导
- 成长建议
- 分享功能

## 🧪 测试逻辑

### MBTI 四个维度
1. **E/I** - 外向/内向 (Extraversion/Introversion)
2. **S/N** - 感觉/直觉 (Sensing/Intuition)
3. **T/F** - 思考/情感 (Thinking/Feeling)
4. **J/P** - 判断/知觉 (Judging/Perceiving)

### A/T 身份特质
- **A (Assertive)**: 自信型 - 更加自信和放松
- **T (Turbulent)**: 敏感型 - 更加敏感和追求完美

## 🎨 设计特点

- **配色方案**: 深色主题配合紫色和蓝色渐变
- **字体**: Crimson Pro (标题) + Noto Sans SC (正文)
- **动画**: 流畅的页面过渡和元素动画
- **组件**: Element Plus UI 库,自定义样式覆盖

## 🔧 技术栈

- **前端框架**: Vue 3 (Composition API)
- **路由**: Vue Router 4
- **UI 库**: Element Plus
- **构建工具**: Vite
- **样式**: CSS3 (CSS Variables + Flexbox/Grid)

## 📝 自定义扩展

### 添加新的测试

1. 在 `utils/testData.js` 中添加新的测试配置
2. 创建对应的题目数据
3. 实现评分逻辑
4. 添加结果数据

### 修改题目

编辑 `src/utils/testData.js` 中的 `mbtiQuestions` 数组

### 自定义人格类型描述

编辑 `src/utils/personalityData.js` 中的 `personalityTypes` 对象

## 📱 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 📄 许可

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request!

## 📞 联系方式

如有问题或建议,欢迎联系项目维护者。
