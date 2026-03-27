import { ref, watch } from 'vue'
import { defaultResume } from '../data/defaultResume.js'

const STORAGE_KEY = 'resume_data'

const resume = ref(loadFromStorage() || JSON.parse(JSON.stringify(defaultResume)))
const currentTemplate = ref('classic')

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (e) {
    console.error('Failed to load from storage:', e)
    return null
  }
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resume.value))
  } catch (e) {
    console.error('Failed to save to storage:', e)
  }
}

watch(resume, (newVal) => {
  saveToStorage()
  window.__resumeData = newVal
}, { deep: true })

export function useResume() {
  const updatePersonal = (field, value) => {
    resume.value.personal[field] = value
  }

  const updateAdvantage = (value) => {
    resume.value.advantage = value
  }

  const addExperience = () => {
    resume.value.experience.push({
      id: Date.now(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: ''
    })
  }

  const updateExperience = (index, field, value) => {
    resume.value.experience[index][field] = value
  }

  const removeExperience = (index) => {
    resume.value.experience.splice(index, 1)
  }

  const addEducation = () => {
    resume.value.education.push({
      id: Date.now(),
      school: '',
      major: '',
      degree: '',
      startDate: '',
      endDate: ''
    })
  }

  const updateEducation = (index, field, value) => {
    resume.value.education[index][field] = value
  }

  const removeEducation = (index) => {
    resume.value.education.splice(index, 1)
  }

  const addSkill = (skill) => {
    if (skill && !resume.value.skills.includes(skill)) {
      resume.value.skills.push(skill)
    }
  }

  const removeSkill = (index) => {
    resume.value.skills.splice(index, 1)
  }

  const addProject = () => {
    resume.value.projects.push({
      id: Date.now(),
      name: '',
      role: '',
      startDate: '',
      endDate: '',
      description: ''
    })
  }

  const updateProject = (index, field, value) => {
    resume.value.projects[index][field] = value
  }

  const removeProject = (index) => {
    resume.value.projects.splice(index, 1)
  }

  const updateAvatar = (base64) => {
    resume.value.personal.avatar = base64
  }

  const updateBackground = (base64) => {
    resume.value.personal.background = base64
  }

  const updateRichContent = (content) => {
    resume.value.richContent = content
  }

  const setTemplate = (templateId) => {
    currentTemplate.value = templateId
  }

  const updateTemplateColor = (color) => {
    resume.value.primaryColor = color
  }

  const exportJson = () => {
    const dataStr = JSON.stringify(resume.value, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `resume_${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importJson = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result)
          resume.value = data
          resolve(data)
        } catch (err) {
          reject(err)
        }
      }
      reader.onerror = reject
      reader.readAsText(file)
    })
  }

  const resetResume = () => {
    resume.value = JSON.parse(JSON.stringify(defaultResume))
  }

  return {
    resume,
    currentTemplate,
    updatePersonal,
    updateAdvantage,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    updateAvatar,
    updateBackground,
    updateRichContent,
    setTemplate,
    updateTemplateColor,
    exportJson,
    importJson,
    resetResume
  }
}
