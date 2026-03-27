<template>
  <div class="form-section">
    <div class="section-header">
      <h3>工作经历</h3>
      <button class="btn btn-primary btn-small" @click="addExperience">+ 添加</button>
    </div>
    
    <div v-for="(exp, index) in resume.experience" :key="exp.id" class="list-item">
      <div class="list-item-header">
        <h4>工作经历 {{ index + 1 }}</h4>
        <button class="btn btn-danger btn-small" @click="removeExperience(index)">删除</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>公司名称</label>
          <input 
            type="text" 
            :value="exp.company"
            @input="updateExperience(index, 'company', $event.target.value)"
            placeholder="请输入公司名称"
          />
        </div>
        <div class="form-group">
          <label>职位</label>
          <input 
            type="text" 
            :value="exp.position"
            @input="updateExperience(index, 'position', $event.target.value)"
            placeholder="请输入职位"
          />
        </div>
        <div class="form-group">
          <label>开始时间</label>
          <input 
            type="month" 
            :value="exp.startDate"
            @input="updateExperience(index, 'startDate', $event.target.value)"
          />
        </div>
        <div class="form-group">
          <label>结束时间</label>
          <input 
            type="month" 
            :value="exp.endDate"
            @input="updateExperience(index, 'endDate', $event.target.value)"
            placeholder="至今"
          />
        </div>
        <div class="form-group full">
          <label>工作描述</label>
          <textarea 
            :value="exp.description"
            @input="updateExperience(index, 'description', $event.target.value)"
            placeholder="请描述工作内容和成就（每行一条）"
            rows="4"
          ></textarea>
        </div>
      </div>
    </div>
    
    <p v-if="resume.experience.length === 0" style="color: var(--text-light); text-align: center; padding: 1rem;">
      暂无工作经历，点击上方按钮添加
    </p>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const resume = inject('resume')
const addExperience = inject('addExperience')
const updateExperience = inject('updateExperience')
const removeExperience = inject('removeExperience')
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
