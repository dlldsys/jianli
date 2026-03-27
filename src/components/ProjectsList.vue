<template>
  <div class="form-section">
    <div class="section-header">
      <h3>项目经历</h3>
      <button class="btn btn-primary btn-small" @click="addProject">+ 添加</button>
    </div>
    
    <div v-for="(proj, index) in resume.projects" :key="proj.id" class="list-item">
      <div class="list-item-header">
        <h4>项目 {{ index + 1 }}</h4>
        <button class="btn btn-danger btn-small" @click="removeProject(index)">删除</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>项目名称</label>
          <input 
            type="text" 
            :value="proj.name"
            @input="updateProject(index, 'name', $event.target.value)"
            placeholder="请输入项目名称"
          />
        </div>
        <div class="form-group">
          <label>担任角色</label>
          <input 
            type="text" 
            :value="proj.role"
            @input="updateProject(index, 'role', $event.target.value)"
            placeholder="如: 技术负责人"
          />
        </div>
        <div class="form-group">
          <label>开始时间</label>
          <input 
            type="month" 
            :value="proj.startDate"
            @input="updateProject(index, 'startDate', $event.target.value)"
          />
        </div>
        <div class="form-group">
          <label>结束时间</label>
          <input 
            type="month" 
            :value="proj.endDate"
            @input="updateProject(index, 'endDate', $event.target.value)"
          />
        </div>
        <div class="form-group full">
          <label>项目描述</label>
          <textarea 
            :value="proj.description"
            @input="updateProject(index, 'description', $event.target.value)"
            placeholder="请描述项目内容和您的贡献"
            rows="3"
          ></textarea>
        </div>
      </div>
    </div>
    
    <p v-if="resume.projects.length === 0" style="color: var(--text-light); text-align: center; padding: 1rem;">
      暂无项目经历，点击上方按钮添加
    </p>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const resume = inject('resume')
const addProject = inject('addProject')
const updateProject = inject('updateProject')
const removeProject = inject('removeProject')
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
