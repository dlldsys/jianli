export const defaultResume = {
  personal: {
    name: '张三',
    gender: '男',
    age: '28',
    phone: '138-0000-0000',
    email: 'zhangsan@example.com',
    location: '北京市朝阳区',
    salary: '25K-35K',
    avatar: '',
    background: ''
  },
  advantage: '5年前端开发经验，熟练掌握Vue、React等主流框架，具有丰富的大型项目开发经验。\n擅长组件库开发、性能优化、前端架构设计。\n具备良好的团队协作能力和沟通能力，能够独立解决问题。',
  experience: [
    {
      id: 1,
      company: '某科技有限公司',
      position: '高级前端工程师',
      startDate: '2021-03',
      endDate: '至今',
      description: '负责公司核心产品的前端架构设计与开发\n主导前端技术选型，推动Vue3技术落地\n优化项目性能，提升页面加载速度50%\n带领5人小组完成多个重要项目'
    }
  ],
  education: [
    {
      id: 1,
      school: '某某大学',
      major: '计算机科学与技术',
      degree: '本科',
      startDate: '2014-09',
      endDate: '2018-06'
    }
  ],
  skills: ['Vue', 'React', 'TypeScript', 'Node.js', 'Webpack', 'Git', 'CSS3', 'HTML5'],
  projects: [
    {
      id: 1,
      name: '企业内部管理系统',
      role: '技术负责人',
      startDate: '2023-01',
      endDate: '2023-06',
      description: '基于Vue3+ElementPlus构建的企业级管理系统，实现了权限管理、数据可视化等功能'
    }
  ]
}

export const resumeTemplates = [
  {
    id: 'classic',
    name: '经典简洁',
    primaryColor: '#1a56db',
    style: 'professional'
  },
  {
    id: 'modern',
    name: '现代简约',
    primaryColor: '#059669',
    style: 'modern'
  },
  {
    id: 'creative',
    name: '创意活力',
    primaryColor: '#dc2626',
    style: 'creative'
  }
]
