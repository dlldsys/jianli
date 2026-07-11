<template>
  <div id="resume-preview" class="resume-template" :style="templateStyle">
    <!-- 背景图片层 -->
    <div v-if="resume.personal.background" class="resume-background"></div>

    <!-- 内容层 -->
    <div class="resume-content">
      <!-- 头像始终渲染，与 richContent 无关 -->
      <div v-if="resume.personal.avatar" class="resume-avatar-wrapper">
        <img
          :src="resume.personal.avatar"
          class="resume-avatar"
          alt="头像"
        />
      </div>

      <!-- 如果有富文本内容，显示富文本 -->
      <div v-if="resume.richContent" class="rich-preview" v-html="resume.richContent"></div>

      <!-- 否则显示表单字段内容 -->
      <template v-else>
        <div class="resume-header">
          <div class="resume-header-info">
            <h2>{{ resume.personal.name || '未填写姓名' }}</h2>
            <p v-if="resume.personal.gender || resume.personal.age">性别: {{ resume.personal.gender || '-' }} | 年龄: {{ resume.personal.age || '-' }}</p>
            <p v-if="resume.personal.phone">手机: {{ resume.personal.phone }}</p>
            <p v-if="resume.personal.email">邮箱: {{ resume.personal.email }}</p>
            <p v-if="resume.personal.location">居住地: {{ resume.personal.location }}</p>
            <p v-if="resume.personal.salary" style="color: var(--primary); font-weight: 600;">期望薪资: {{ resume.personal.salary }}</p>
          </div>
        </div>

        <!-- 个人优势 -->
        <div v-if="resume.advantage" class="resume-section">
          <h3>个人优势</h3>
          <div class="resume-advantage" v-html="renderMarkdown(resume.advantage)"></div>
        </div>

        <!-- 工作经历 -->
        <div v-if="resume.experience && resume.experience.length > 0" class="resume-section">
          <h3>工作经历</h3>
          <div v-for="(exp, idx) in resume.experience" :key="exp.id" class="resume-item">
            <div class="resume-item-header">
              <h4>{{ exp.company || '公司名称' }}</h4>
              <span>{{ formatDate(exp.startDate) }} - {{ formatDate(exp.endDate, '至今') }}</span>
            </div>
            <p><strong>{{ exp.position || '职位' }}</strong></p>
            <div v-if="exp.description" class="resume-description" v-html="renderMarkdown(exp.description)"></div>
          </div>
        </div>

        <!-- 学习经历 -->
        <div v-if="resume.education && resume.education.length > 0" class="resume-section">
          <h3>学习经历</h3>
          <div v-for="edu in resume.education" :key="edu.id" class="resume-item">
            <div class="resume-item-header">
              <h4>{{ edu.school || '学校名称' }}</h4>
              <span>{{ formatDate(edu.startDate) }} - {{ formatDate(edu.endDate) }}</span>
            </div>
            <p>{{ edu.major || '专业' }} | {{ edu.degree || '学历' }}</p>
          </div>
        </div>

        <!-- 技能特长 -->
        <div v-if="resume.skills && resume.skills.length > 0" class="resume-section">
          <h3>技能特长</h3>
          <div class="resume-skills">
            <span v-for="skill in resume.skills" :key="skill" class="resume-skill-tag">{{ skill }}</span>
          </div>
        </div>

        <!-- 项目经历 -->
        <div v-if="resume.projects && resume.projects.length > 0" class="resume-section">
          <h3>项目经历</h3>
          <div v-for="proj in resume.projects" :key="proj.id" class="resume-item">
            <div class="resume-item-header">
              <h4>{{ proj.name || '项目名称' }}</h4>
              <span>{{ formatDate(proj.startDate) }} - {{ formatDate(proj.endDate) }}</span>
            </div>
            <p><strong>{{ proj.role || '角色' }}</strong></p>
            <div v-if="proj.description" class="resume-description" v-html="renderMarkdown(proj.description)"></div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useResume } from '../composables/useResume.js'
import { resumeTemplates } from '../data/defaultResume.js'

const props = defineProps({
  templateId: {
    type: String,
    default: 'classic'
  }
})

const { resume } = useResume()

// 强制响应式追踪：确保访问所有关键属性，任何变化都会触发重新渲染
const resumeData = computed(() => {
  const data = resume.value
  return {
    name: data.personal?.name,
    gender: data.personal?.gender,
    age: data.personal?.age,
    phone: data.personal?.phone,
    email: data.personal?.email,
    location: data.personal?.location,
    salary: data.personal?.salary,
    avatar: data.personal?.avatar,
    background: data.personal?.background,
    advantage: data.advantage,
    richContent: data.richContent,
    expLen: data.experience?.length || 0,
    eduLen: data.education?.length || 0,
    skillLen: data.skills?.length || 0,
    projLen: data.projects?.length || 0,
    primaryColor: data.primaryColor
  }
})

const currentTemplate = computed(() => {
  return resumeTemplates.find(t => t.id === props.templateId) || resumeTemplates[0]
})

const templateStyle = computed(() => ({
  '--template-primary': resumeData.value.primaryColor || currentTemplate.value.primaryColor,
  '--template-bg-url': resumeData.value.background ? `url(${resumeData.value.background})` : 'none'
}))

const formatDate = (dateStr, defaultText = '') => {
  if (!dateStr) return defaultText || '-'
  if (/^\d{4}-\d{2}$/.test(dateStr)) {
    const [year, month] = dateStr.split('-')
    return `${year}年${parseInt(month)}月`
  }
  return dateStr
}

const renderMarkdown = (text) => {
  if (!text) return ''
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/^### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/^# (.+)$/gm, '<h2>$1</h2>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
  if (html.includes('<li>')) {
    html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
  }
  return `<p>${html}</p>`
}
</script>

<style scoped>
.resume-template {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 800px;
  background: white;
}

.resume-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: var(--template-bg-url);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

.resume-background::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.92);
}

.resume-content {
  position: relative;
  z-index: 1;
  padding: 2rem;
  background: transparent;
}

/* 头像始终渲染 */
.resume-avatar-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.resume-avatar {
  width: 100px;
  height: 100px;
  border-radius: 0.5rem;
  object-fit: cover;
  border: 3px solid var(--template-primary, var(--primary));
  flex-shrink: 0;
}

/* 富文本预览样式 */
.rich-preview {
  line-height: 1.8;
}

.rich-preview :deep(h1) {
  font-size: 1.75rem;
  color: var(--template-primary, var(--primary));
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid var(--template-primary, var(--primary));
}

.rich-preview :deep(h2) {
  font-size: 1.25rem;
  color: var(--template-primary, var(--primary));
  margin: 1.5rem 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--template-primary, var(--primary));
}

.rich-preview :deep(h3) {
  font-size: 1.1rem;
  color: #333;
  margin: 1rem 0 0.5rem;
}

.rich-preview :deep(h4) {
  font-size: 1rem;
  color: #333;
  margin: 0.75rem 0 0.5rem;
}

.rich-preview :deep(p) {
  margin-bottom: 0.75rem;
  color: #555;
}

.rich-preview :deep(ul),
.rich-preview :deep(ol) {
  margin: 0.75rem 0;
  padding-left: 1.5rem;
}

.rich-preview :deep(li) {
  margin-bottom: 0.5rem;
}

.rich-preview :deep(strong) {
  font-weight: 600;
  color: #333;
}

.rich-preview :deep(em) {
  font-style: italic;
}

.rich-preview :deep(a) {
  color: var(--template-primary, var(--primary));
  text-decoration: underline;
}

.rich-preview :deep(hr) {
  border: none;
  border-top: 1px dashed #e5e7eb;
  margin: 1.5rem 0;
}

.rich-preview :deep(img) {
  max-width: 100px;
  max-height: 100px;
  border-radius: 0.5rem;
  object-fit: cover;
}

.resume-header {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 3px solid var(--template-primary, var(--primary));
}

.resume-header-info h2 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
  color: var(--template-primary, var(--primary));
}

.resume-header-info p {
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 0.25rem;
}

.resume-section {
  margin-bottom: 1.5rem;
}

.resume-section h3 {
  font-size: 1.125rem;
  color: var(--template-primary, var(--primary));
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--template-primary, var(--primary));
  text-transform: uppercase;
  letter-spacing: 1px;
}

.resume-item {
  margin-bottom: 1rem;
  padding-left: 0.5rem;
  border-left: 3px solid var(--template-primary, var(--primary));
}

.resume-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.25rem;
}

.resume-item-header h4 {
  font-size: 1rem;
  color: #333;
}

.resume-item-header span {
  color: #999;
  font-size: 0.875rem;
}

.resume-description {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #555;
}

.resume-description p {
  margin-bottom: 0.25rem;
}

.resume-description ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

.resume-description li {
  margin-bottom: 0.25rem;
}

.resume-description strong {
  color: #333;
}

.resume-advantage {
  font-size: 0.875rem;
  color: #555;
}

.resume-advantage p {
  margin-bottom: 0.5rem;
}

.resume-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.resume-skill-tag {
  padding: 0.25rem 0.75rem;
  background: var(--template-primary, var(--primary));
  color: white;
  border-radius: 2rem;
  font-size: 0.75rem;
  font-weight: 500;
}
</style>
