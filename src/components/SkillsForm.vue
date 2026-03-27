<template>
  <div class="form-section">
    <h3>技能特长</h3>
    <div class="skill-tags">
      <span v-for="(skill, index) in resume.skills" :key="index" class="skill-tag">
        {{ skill }}
        <button @click="removeSkill(index)">&times;</button>
      </span>
    </div>
    <div class="add-skill-input" style="margin-top: 1rem;">
      <input 
        type="text" 
        v-model="newSkill" 
        @keyup.enter="addNewSkill"
        placeholder="输入技能后按回车添加"
      />
      <button class="btn btn-primary btn-small" @click="addNewSkill">添加</button>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'

const resume = inject('resume')
const addSkill = inject('addSkill')
const removeSkill = inject('removeSkill')

const newSkill = ref('')

const addNewSkill = () => {
  if (newSkill.value.trim()) {
    addSkill(newSkill.value.trim())
    newSkill.value = ''
  }
}
</script>
