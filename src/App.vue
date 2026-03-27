<template>
  <div class="app-container">
    <header class="header">
      <h1>简历编辑器</h1>
      <div class="header-actions">
        <button class="btn btn-outline" @click="showTemplateModal = true">选择模板</button>
        <button class="btn btn-primary" @click="handleExportPdf">导出 PDF</button>
      </div>
    </header>

    <div class="main-content">
      <div class="editor-panel">
        <div class="mode-tabs">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            :class="['mode-tab', { active: currentMode === tab.id }]"
            @click="switchMode(tab.id)"
          >
            {{ tab.name }}
          </button>
        </div>

        <!-- 表单编辑模式 -->
        <div v-if="currentMode === 'form'" class="editor-content">
          <PersonalInfoForm />
          <AdvantageForm />
          <ExperienceList />
          <EducationList />
          <SkillsForm />
          <ProjectsList />
          <ImageUpload />
        </div>

        <!-- 富文本编辑模式 -->
        <div v-if="currentMode === 'richtext'" class="source-editor-container">
          <RichTextEditor ref="richTextRef" />
        </div>
      </div>

      <div class="preview-panel">
        <div class="preview-container">
          <ResumePreview :template-id="currentTemplate" />
        </div>
      </div>
    </div>

    <!-- 模板选择弹窗 -->
    <div v-if="showTemplateModal" class="modal-overlay" @click.self="showTemplateModal = false">
      <div class="modal" style="max-width: 600px;">
        <div class="modal-header">
          <h2>选择模板与配色</h2>
          <button class="modal-close" @click="showTemplateModal = false">&times;</button>
        </div>
        <div class="template-section">
          <h4>选择模板</h4>
          <div class="template-grid">
            <div 
              v-for="template in templates" 
              :key="template.id"
              :class="['template-card', { active: currentTemplate === template.id }]"
              @click="selectTemplate(template.id)"
            >
              <div class="template-preview" :style="{ background: template.primaryColor + '20', borderTop: `4px solid ${template.primaryColor}` }">
                模板预览
              </div>
              <h4>{{ template.name }}</h4>
            </div>
          </div>
        </div>
        <div class="template-section">
          <h4>自定义主题色</h4>
          <div class="color-picker-row">
            <div class="color-presets">
              <button 
                v-for="color in presetColors" 
                :key="color"
                type="button"
                class="color-preset"
                :style="{ background: color }"
                :class="{ active: customColor === color }"
                @click="setTemplateColor(color)"
              ></button>
            </div>
            <div class="color-input-group">
              <label>选择颜色:</label>
              <input type="color" v-model="customColor" @change="setTemplateColor(customColor)" />
              <input type="text" v-model="customColor" @change="setTemplateColor(customColor)" placeholder="#4f46e5" />
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" @click="showTemplateModal = false">确认</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, provide, onMounted, nextTick } from 'vue'
import { useResume } from './composables/useResume.js'
import { resumeTemplates } from './data/defaultResume.js'
import { exportToPdf } from './utils/export.js'
import PersonalInfoForm from './components/PersonalInfoForm.vue'
import AdvantageForm from './components/AdvantageForm.vue'
import ExperienceList from './components/ExperienceList.vue'
import EducationList from './components/EducationList.vue'
import SkillsForm from './components/SkillsForm.vue'
import ProjectsList from './components/ProjectsList.vue'
import ImageUpload from './components/ImageUpload.vue'
import ResumePreview from './components/ResumePreview.vue'
import RichTextEditor from './components/RichTextEditor.vue'

// 使用 useResume 获取所有函数和数据
const resumeComposable = useResume()

// Provide 所有需要的数据和函数给子组件
provide('resume', resumeComposable.resume)
provide('updatePersonal', resumeComposable.updatePersonal)
provide('updateAdvantage', resumeComposable.updateAdvantage)
provide('addExperience', resumeComposable.addExperience)
provide('updateExperience', resumeComposable.updateExperience)
provide('removeExperience', resumeComposable.removeExperience)
provide('addEducation', resumeComposable.addEducation)
provide('updateEducation', resumeComposable.updateEducation)
provide('removeEducation', resumeComposable.removeEducation)
provide('addSkill', resumeComposable.addSkill)
provide('removeSkill', resumeComposable.removeSkill)
provide('addProject', resumeComposable.addProject)
provide('updateProject', resumeComposable.updateProject)
provide('removeProject', resumeComposable.removeProject)
provide('updateAvatar', resumeComposable.updateAvatar)
provide('updateBackground', resumeComposable.updateBackground)

// 模式切换
const currentMode = ref('form')
const richTextRef = ref(null)

const tabs = [
  { id: 'form', name: '表单编辑' },
  { id: 'richtext', name: '富文本' }
]

const switchMode = (mode) => {
  currentMode.value = mode
}

// 模板相关
const showTemplateModal = ref(false)
const templates = ref(resumeTemplates)
const customColor = ref('#4f46e5')

const presetColors = [
  '#4f46e5', '#059669', '#dc2626', '#ea580c', 
  '#2563eb', '#7c3aed', '#db2777', '#0891b2',
  '#65a30d', '#ca8a04', '#64748b', '#1f2937'
]

const selectTemplate = (templateId) => {
  resumeComposable.setTemplate(templateId)
}

const setTemplateColor = (color) => {
  resumeComposable.updateTemplateColor(color)
}

// 导出功能
const handleExportPdf = async () => {
  try {
    await exportToPdf('resume-preview', resumeComposable.resume.value.personal.name || 'resume')
  } catch (e) {
    console.error('Export PDF failed:', e)
    alert('导出PDF失败: ' + e.message)
  }
}

// 初始化
onMounted(() => {
  window.__resumeData = resumeComposable.resume.value
})
</script>

<style scoped>
.source-editor-container {
  padding: 1rem 0;
  height: calc(100vh - 160px);
  display: flex;
  flex-direction: column;
}

.template-section {
  margin-bottom: 1.5rem;
}

.template-section h4 {
  margin-bottom: 0.75rem;
  font-size: 0.875rem;
  color: var(--text-light);
}

.color-picker-row {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.color-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.color-preset {
  width: 32px;
  height: 32px;
  border-radius: 0.5rem;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s;
  padding: 0;
}

.color-preset:hover {
  transform: scale(1.1);
  border-color: #333;
}

.color-preset.active {
  border-color: #333;
  box-shadow: 0 0 0 2px white, 0 0 0 4px #333;
}

.color-input-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.color-input-group input[type="color"] {
  width: 50px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  cursor: pointer;
}

.color-input-group input[type="text"] {
  flex: 1;
  max-width: 120px;
  padding: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  font-family: monospace;
}
</style>
