<template>
  <div class="form-section">
    <div class="section-header">
      <h3>学习经历</h3>
      <button class="btn btn-primary btn-small" @click="addEducation">+ 添加</button>
    </div>
    
    <div v-for="(edu, index) in resume.education" :key="edu.id" class="list-item">
      <div class="list-item-header">
        <h4>学习经历 {{ index + 1 }}</h4>
        <button class="btn btn-danger btn-small" @click="removeEducation(index)">删除</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>学校名称</label>
          <input 
            type="text" 
            :value="edu.school"
            @input="updateEducation(index, 'school', $event.target.value)"
            placeholder="请输入学校名称"
          />
        </div>
        <div class="form-group">
          <label>专业</label>
          <input 
            type="text" 
            :value="edu.major"
            @input="updateEducation(index, 'major', $event.target.value)"
            placeholder="请输入专业"
          />
        </div>
        <div class="form-group">
          <label>学历</label>
          <select 
            :value="edu.degree"
            @change="updateEducation(index, 'degree', $event.target.value)"
          >
            <option value="">请选择</option>
            <option value="高中">高中</option>
            <option value="大专">大专</option>
            <option value="本科">本科</option>
            <option value="硕士">硕士</option>
            <option value="博士">博士</option>
          </select>
        </div>
        <div class="form-group">
          <label>时间</label>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <input 
              type="month" 
              :value="edu.startDate"
              @input="updateEducation(index, 'startDate', $event.target.value)"
              style="flex: 1;"
            />
            <span>至</span>
            <input 
              type="month" 
              :value="edu.endDate"
              @input="updateEducation(index, 'endDate', $event.target.value)"
              style="flex: 1;"
            />
          </div>
        </div>
      </div>
    </div>
    
    <p v-if="resume.education.length === 0" style="color: var(--text-light); text-align: center; padding: 1rem;">
      暂无学习经历，点击上方按钮添加
    </p>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const resume = inject('resume')
const addEducation = inject('addEducation')
const updateEducation = inject('updateEducation')
const removeEducation = inject('removeEducation')
</script>

<style scoped>
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.section-header h3 {
  margin-bottom: 0;
}
</style>
