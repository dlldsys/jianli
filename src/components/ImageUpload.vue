<template>
  <div class="form-section">
    <h3>图片设置</h3>
    <div class="form-grid">
      <div class="form-group">
        <label>头像照片</label>
        <div class="image-upload-area" @click="triggerAvatarUpload">
          <img v-if="resume.personal.avatar" :src="resume.personal.avatar" alt="头像" />
          <div v-else>
            <p>点击上传头像</p>
            <p style="font-size: 0.75rem; color: var(--text-light);">支持 JPG、PNG 格式</p>
          </div>
        </div>
        <button v-if="resume.personal.avatar" class="btn btn-outline btn-small" @click="updateAvatar('')" style="margin-top: 0.5rem;">
          移除头像
        </button>
      </div>
      <div class="form-group">
        <label>背景图片</label>
        <div class="image-upload-area" @click="triggerBgUpload">
          <img v-if="resume.personal.background" :src="resume.personal.background" alt="背景" style="max-height: 150px;" />
          <div v-else>
            <p>点击上传背景</p>
            <p style="font-size: 0.75rem; color: var(--text-light);">支持 JPG、PNG 格式</p>
          </div>
        </div>
        <button v-if="resume.personal.background" class="btn btn-outline btn-small" @click="updateBackground('')" style="margin-top: 0.5rem;">
          移除背景
        </button>
      </div>
    </div>
    <input type="file" ref="avatarInput" accept="image/*" style="display: none" @change="handleAvatarUpload" />
    <input type="file" ref="bgInput" accept="image/*" style="display: none" @change="handleBgUpload" />
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'

const resume = inject('resume')
const updateAvatar = inject('updateAvatar')
const updateBackground = inject('updateBackground')

const avatarInput = ref(null)
const bgInput = ref(null)

const triggerAvatarUpload = () => {
  avatarInput.value?.click()
}

const triggerBgUpload = () => {
  bgInput.value?.click()
}

const handleAvatarUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      updateAvatar(event.target.result)
    }
    reader.readAsDataURL(file)
  }
  e.target.value = ''
}

const handleBgUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      updateBackground(event.target.result)
    }
    reader.readAsDataURL(file)
  }
  e.target.value = ''
}
</script>
