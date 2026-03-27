<template>
  <div class="form-section">
    <h3>个人优势</h3>
    <div class="form-group full">
      <label>请描述您的个人优势（支持多行）</label>
      <textarea 
        :value="resume.advantage" 
        @input="updateAdvantage($event.target.value)"
        placeholder="请输入个人优势介绍..."
        rows="6"
      ></textarea>
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const resume = inject('resume')
const updateAdvantage = inject('updateAdvantage')
</script>
