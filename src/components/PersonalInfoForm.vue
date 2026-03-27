<template>
  <div class="form-section">
    <h3>基本信息</h3>
    <div class="form-grid">
      <div class="form-group">
        <label>姓名</label>
        <input 
          type="text" 
          :value="resume.personal.name" 
          @input="updatePersonal('name', $event.target.value)"
          placeholder="请输入姓名"
        />
      </div>
      <div class="form-group">
        <label>性别</label>
        <select 
          :value="resume.personal.gender"
          @change="updatePersonal('gender', $event.target.value)"
        >
          <option value="">请选择</option>
          <option value="男">男</option>
          <option value="女">女</option>
        </select>
      </div>
      <div class="form-group">
        <label>年龄</label>
        <input 
          type="text" 
          :value="resume.personal.age" 
          @input="updatePersonal('age', $event.target.value)"
          placeholder="请输入年龄"
        />
      </div>
      <div class="form-group">
        <label>手机号码</label>
        <input 
          type="tel" 
          :value="resume.personal.phone" 
          @input="updatePersonal('phone', $event.target.value)"
          placeholder="请输入手机号码"
        />
      </div>
      <div class="form-group">
        <label>邮箱</label>
        <input 
          type="email" 
          :value="resume.personal.email" 
          @input="updatePersonal('email', $event.target.value)"
          placeholder="请输入邮箱"
        />
      </div>
      <div class="form-group">
        <label>居住地</label>
        <input 
          type="text" 
          :value="resume.personal.location" 
          @input="updatePersonal('location', $event.target.value)"
          placeholder="请输入居住地"
        />
      </div>
      <div class="form-group full">
        <label>期望薪资</label>
        <input 
          type="text" 
          :value="resume.personal.salary" 
          @input="updatePersonal('salary', $event.target.value)"
          placeholder="如: 20K-30K"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const resume = inject('resume')
const updatePersonal = inject('updatePersonal')
</script>
