<template>
  <div class="full-editor-wrapper">
    <div class="sync-bar">
      <button class="btn-sync sync-from-form" @click="syncFromForm">
        从表单同步
      </button>
      <button class="btn-sync sync-to-form" @click="syncToForm">
        同步到表单
      </button>
      <span class="sync-hint">富文本编辑不会自动覆盖表单数据，可手动同步</span>
    </div>
    <div class="editor-content">
      <div class="editor-pane">
        <div class="pane-header">
          <span>简历内容编辑</span>
        </div>
        <div class="toolbar">
          <button @click="editor?.chain().focus().toggleBold().run()" :class="{ active: editor?.isActive('bold') }" title="粗体">
            <strong>B</strong>
          </button>
          <button @click="editor?.chain().focus().toggleItalic().run()" :class="{ active: editor?.isActive('italic') }" title="斜体">
            <em>I</em>
          </button>
          <button @click="editor?.chain().focus().toggleUnderline().run()" :class="{ active: editor?.isActive('underline') }" title="下划线">
            <u>U</u>
          </button>
          <span class="separator">|</span>
          <button @click="editor?.chain().focus().toggleHeading({ level: 1 }).run()" :class="{ active: editor?.isActive('heading', { level: 1 }) }" title="标题1">
            H1
          </button>
          <button @click="editor?.chain().focus().toggleHeading({ level: 2 }).run()" :class="{ active: editor?.isActive('heading', { level: 2 }) }" title="标题2">
            H2
          </button>
          <button @click="editor?.chain().focus().toggleHeading({ level: 3 }).run()" :class="{ active: editor?.isActive('heading', { level: 3 }) }" title="标题3">
            H3
          </button>
          <span class="separator">|</span>
          <button @click="editor?.chain().focus().toggleBulletList().run()" :class="{ active: editor?.isActive('bulletList') }" title="无序列表">
            •
          </button>
          <button @click="editor?.chain().focus().toggleOrderedList().run()" :class="{ active: editor?.isActive('orderedList') }" title="有序列表">
            1.
          </button>
          <span class="separator">|</span>
          <button @click="editor?.chain().focus().setTextAlign('left').run()" :class="{ active: editor?.isActive({ textAlign: 'left' }) }" title="左对齐">
            left
          </button>
          <button @click="editor?.chain().focus().setTextAlign('center').run()" :class="{ active: editor?.isActive({ textAlign: 'center' }) }" title="居中">
            center
          </button>
          <button @click="editor?.chain().focus().setTextAlign('right').run()" :class="{ active: editor?.isActive({ textAlign: 'right' }) }" title="右对齐">
            right
          </button>
          <span class="separator">|</span>
          <button @click="editor?.chain().focus().setHorizontalRule().run()" title="水平线">
            hr
          </button>
          <button @click="setLink" :class="{ active: editor?.isActive('link') }" title="添加链接">
            link
          </button>
          <button @click="editor?.chain().focus().unsetAllMarks().clearNodes().run()" title="清除格式">
            clear
          </button>
        </div>
        <div class="editor-container">
          <editor-content :editor="editor" />
        </div>
      </div>
      <div class="preview-pane">
        <div class="pane-header">
          <span>实时预览</span>
        </div>
        <div class="preview-content" v-html="previewContent"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue'
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import HorizontalRule from '@tiptap/extension-horizontal-rule'
import { useResume } from '../composables/useResume.js'

// 使用 useResume 获取响应式数据（不再用 window.__resumeData）
const { resume, updateRichContent, updatePersonal, updateAdvantage } = useResume()

const previewContent = ref('')

const formatDate = (d) => {
  if (!d) return ''
  if (/^\d{4}-\d{2}$/.test(d)) {
    const [y, m] = d.split('-')
    return `${y}年${parseInt(m)}月`
  }
  return d
}

const generateInitialContent = () => {
  const r = resume.value
  if (!r) return ''

  const p = r.personal || {}
  let html = ''

  // 头像
  if (p.avatar) {
    html += `<p><img src="${p.avatar}" alt="头像" style="width:100px;height:100px;border-radius:8px;object-fit:cover;" /></p>`
  }

  if (p.name) {
    html += `<h1>${p.name}</h1>`
  }

  let meta = []
  if (p.gender) meta.push(p.gender)
  if (p.age) meta.push(`${p.age}岁`)
  if (p.phone) meta.push(p.phone)
  if (p.email) meta.push(p.email)
  if (meta.length > 0) {
    html += `<p>${meta.join(' | ')}</p>`
  }

  if (p.location) html += `<p>📍 ${p.location}</p>`
  if (p.salary) html += `<p>💰 ${p.salary}</p>`

  if (r.advantage) {
    html += `<h2>个人优势</h2><p>${r.advantage.replace(/\n/g, '<br>')}</p>`
  }

  if (r.experience && r.experience.length > 0) {
    html += `<h2>工作经历</h2>`
    r.experience.forEach(exp => {
      html += `<h3>${exp.company || '-'}</h3>`
      html += `<p><strong>${exp.position || '-'}</strong></p>`
      if (exp.startDate || exp.endDate) {
        html += `<p>${formatDate(exp.startDate)} - ${exp.endDate ? formatDate(exp.endDate) : '至今'}</p>`
      }
      if (exp.description) {
        html += `<p>${exp.description.replace(/\n/g, '<br>')}</p>`
      }
    })
  }

  if (r.education && r.education.length > 0) {
    html += `<h2>学习经历</h2>`
    r.education.forEach(edu => {
      html += `<h3>${edu.school || '-'}</h3>`
      html += `<p>${edu.major || '-'} | ${edu.degree || '-'}</p>`
      if (edu.startDate || edu.endDate) {
        html += `<p>${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}</p>`
      }
    })
  }

  if (r.skills && r.skills.length > 0) {
    html += `<h2>技能特长</h2><ul>`
    r.skills.forEach(skill => {
      html += `<li>${skill}</li>`
    })
    html += `</ul>`
  }

  if (r.projects && r.projects.length > 0) {
    html += `<h2>项目经历</h2>`
    r.projects.forEach(proj => {
      html += `<h3>${proj.name || '-'}</h3>`
      html += `<p><strong>${proj.role || '-'}</strong></p>`
      if (proj.startDate || proj.endDate) {
        html += `<p>${formatDate(proj.startDate)} - ${formatDate(proj.endDate)}</p>`
      }
      if (proj.description) {
        html += `<p>${proj.description.replace(/\n/g, '<br>')}</p>`
      }
    })
  }

  return html
}

// 从表单同步到富文本编辑器（手动触发）
const syncFromForm = () => {
  if (!editor.value) return
  const content = generateInitialContent()
  editor.value.commands.setContent(content)
  previewContent.value = content
  updateRichContent(content)
}

// 从富文本同步到表单（手动触发）
const syncToForm = () => {
  if (!editor.value) return
  const html = editor.value.getHTML()
  parseHtmlToFormData(html)
}

// HTML 解析为表单数据（只在手动触发时调用）
const parseHtmlToFormData = (html) => {
  const tempDiv = document.createElement('div')
  tempDiv.innerHTML = html

  const h1 = tempDiv.querySelector('h1')
  const paragraphs = Array.from(tempDiv.querySelectorAll('p'))

  if (h1) {
    updatePersonal('name', h1.textContent.trim())
  }

  // 解析基本信息段落（含 | 分隔符的第一段）
  if (paragraphs.length > 0 && paragraphs[0].textContent.includes('|')) {
    const metaText = paragraphs[0].textContent
    const parts = metaText.split('|').map(part => part.trim())

    if (parts.length >= 1) updatePersonal('gender', parts[0].replace(/岁$/, '').trim())
    if (parts.length >= 2) updatePersonal('age', parts[1].replace(/岁$/, '').trim())
    if (parts.length >= 3) updatePersonal('phone', parts[2])
    if (parts.length >= 4) updatePersonal('email', parts[3])
  }

  // 解析个人优势
  const h2Elements = Array.from(tempDiv.querySelectorAll('h2'))
  const advantageH2 = h2Elements.find(h2 => h2.textContent.includes('个人优势'))
  if (advantageH2) {
    const nextP = advantageH2.nextElementSibling
    if (nextP && nextP.tagName === 'P') {
      updateAdvantage(nextP.innerHTML.replace(/<br\s*\/?>/g, '\n'))
    }
  }
}

// 编辑器初始化：如果有已保存的 richContent 就用它，否则从表单生成
const initialContent = resume.value.richContent || generateInitialContent()

const editor = useEditor({
  content: initialContent,
  extensions: [
    StarterKit,
    Placeholder.configure({
      placeholder: '开始编辑您的简历内容...'
    }),
    Link.configure({
      openOnClick: false
    }),
    Underline,
    TextStyle,
    Color,
    TextAlign.configure({
      types: ['heading', 'paragraph']
    }),
    HorizontalRule
  ],
  onUpdate: ({ editor }) => {
    const html = editor.getHTML()
    previewContent.value = html
    // 只更新 richContent 用于预览，不再自动反向覆盖表单
    updateRichContent(html)
  }
})

const setLink = () => {
  const previousUrl = editor.value?.getAttributes('link').href
  const url = window.prompt('输入链接地址:', previousUrl || '')

  if (url === null) return

  if (url === '') {
    editor.value?.chain().focus().extendMarkRange('link').unsetLink().run()
    return
  }

  editor.value?.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
}

defineExpose({ editor, syncFromForm, syncToForm })

onMounted(() => {
  if (editor.value) {
    previewContent.value = editor.value.getHTML()
  }
})

onUnmounted(() => {
  editor.value?.destroy()
})
</script>

<style scoped>
.full-editor-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
}

.sync-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
  margin-bottom: 0.5rem;
  flex-shrink: 0;
}

.btn-sync {
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.375rem;
  background: white;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.2s;
}

.sync-from-form {
  color: var(--primary);
  border-color: var(--primary);
}

.sync-from-form:hover {
  background: var(--primary);
  color: white;
}

.sync-to-form {
  color: var(--success, #10b981);
  border-color: var(--success, #10b981);
}

.sync-to-form:hover {
  background: var(--success, #10b981);
  color: white;
}

.sync-hint {
  font-size: 0.75rem;
  color: var(--text-light);
  margin-left: 0.5rem;
}

.editor-content {
  display: flex;
  flex: 1;
  gap: 1rem;
  min-height: 0;
}

.editor-pane {
  flex: 1;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  overflow: hidden;
  min-width: 0;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  padding: 0.5rem;
  background: var(--bg-light);
  border-bottom: 1px solid var(--border);
}

.toolbar button {
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 0.25rem;
  background: white;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.2s;
}

.toolbar button:hover {
  background: var(--bg-light);
}

.toolbar button.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.separator {
  color: var(--border);
  padding: 0 0.25rem;
  align-self: center;
}

.editor-container {
  flex: 1;
  overflow-y: auto;
}

.preview-pane {
  flex: 1;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  overflow: hidden;
  background: white;
  min-width: 0;
}

.pane-header {
  padding: 0.75rem 1rem;
  background: var(--bg-light);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-dark);
  border-bottom: 1px solid var(--border);
}

.preview-content {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  line-height: 1.8;
  font-size: 15px;
}

.preview-content :deep(h1) {
  font-size: 1.75rem;
  color: var(--primary, #4f46e5);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--primary, #4f46e5);
}

.preview-content :deep(h2) {
  font-size: 1.25rem;
  color: var(--primary, #4f46e5);
  margin: 1.5rem 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}

.preview-content :deep(h3) {
  font-size: 1.1rem;
  color: #333;
  margin: 1rem 0 0.5rem;
}

.preview-content :deep(p) {
  margin-bottom: 0.75rem;
  color: #555;
}

.preview-content :deep(ul),
.preview-content :deep(ol) {
  margin: 0.75rem 0;
  padding-left: 1.5rem;
}

.preview-content :deep(li) {
  margin-bottom: 0.5rem;
}

.preview-content :deep(hr) {
  border: none;
  border-top: 1px dashed #e5e7eb;
  margin: 1.5rem 0;
}

.preview-content :deep(a) {
  color: var(--primary, #4f46e5);
  text-decoration: underline;
}

.preview-content :deep(img) {
  max-width: 100px;
  max-height: 100px;
  border-radius: 0.5rem;
  object-fit: cover;
}
</style>

<style>
.ProseMirror {
  flex: 1;
  padding: 1rem;
  min-height: 300px;
  outline: none;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 15px;
  line-height: 1.6;
}

.ProseMirror p.is-editor-empty:first-child::before {
  content: attr(data-placeholder);
  float: left;
  color: #adb5bd;
  pointer-events: none;
  height: 0;
}

.ProseMirror h1 {
  font-size: 1.75rem;
  color: var(--primary, #4f46e5);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--primary, #4f46e5);
}

.ProseMirror h2 {
  font-size: 1.25rem;
  color: var(--primary, #4f46e5);
  margin: 1.5rem 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.ProseMirror h3 {
  font-size: 1.1rem;
  color: #333;
  margin: 1rem 0 0.5rem;
}

.ProseMirror ul,
.ProseMirror ol {
  padding-left: 1.5rem;
  margin: 0.75rem 0;
}

.ProseMirror li {
  margin-bottom: 0.5rem;
}

.ProseMirror hr {
  border: none;
  border-top: 1px dashed #e5e7eb;
  margin: 1.5rem 0;
}

.ProseMirror a {
  color: var(--primary, #4f46e5);
  text-decoration: underline;
}

.ProseMirror strong {
  font-weight: 600;
}

.ProseMirror em {
  font-style: italic;
}

.ProseMirror u {
  text-decoration: underline;
}

.ProseMirror p {
  margin-bottom: 0.75rem;
}

.ProseMirror img {
  max-width: 100px;
  max-height: 100px;
  border-radius: 0.5rem;
  object-fit: cover;
}
</style>
