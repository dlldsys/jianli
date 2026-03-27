# 在线简历编辑器

一个功能完整的在线简历编辑工具，基于 Vue 3 构建，支持表单编辑、富文本编辑、PDF 导出，可直接部署到 GitHub Pages。

**在线访问地址**: https://d-codes.github.io/jianli/

## 功能特性

- **多种编辑模式**
  - 表单编辑：直观填写简历信息
  - 富文本编辑（TipTap）：所见即所得的编辑体验

- **完整简历字段**
  - 基本信息：姓名、性别、年龄、手机、邮箱、居住地、期望薪资
  - 个人优势：多行文本描述
  - 工作经历：支持多条记录，含公司、职位、时间、描述
  - 学习经历：教育背景，含学校、专业、学历、时间
  - 技能特长：标签化管理
  - 项目经历：项目经验，含项目名、角色、时间、描述

- **图片上传**
  - 头像照片上传
  - 背景图片自定义（cover 模式铺满）

- **导出功能**
  - PDF 导出（高清打印）

- **数据管理**
  - 自动保存到本地 localStorage

- **模板系统**
  - 经典简洁模板
  - 现代简约模板
  - 创意活力模板
  - 自定义主题色（12 种预设色 + 颜色选择器）

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建部署

```bash
npm run build
```

构建完成后，`dist` 目录中的文件可以直接部署到 GitHub Pages。

## 部署到 GitHub Pages

### 方式一：GitHub Actions 自动部署（推荐）

1. 在 GitHub 创建仓库（如 `jianli`）
2. 将项目推送到仓库的 `main` 分支
3. 启用 GitHub Actions 部署：
   - 进入仓库 **Settings** → **Pages**
   - 在 **Source** 中选择 **GitHub Actions**
4. 每次 push 到 `main` 分支会自动部署

### 方式二：手动部署

1. 在 GitHub 创建仓库
2. 将项目推送到仓库
3. 在仓库设置中启用 GitHub Pages
4. 选择 `gh-pages` 分支或 `main` 分支的 `/docs` 目录

## 技术栈

- Vue 3 (Composition API)
- Vite
- TipTap（富文本编辑器）
- html2pdf.js（PDF 导出）
- FileSaver.js

## 项目结构

```
jianli/
├── index.html
├── package.json
├── vite.config.js
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions 部署脚本
├── dist/                       # 构建输出目录
├── doc/
│   └── 开发文档.md             # 开发文档
└── src/
    ├── main.js
    ├── App.vue
    ├── style.css
    ├── components/
    │   ├── PersonalInfoForm.vue
    │   ├── AdvantageForm.vue
    │   ├── ExperienceList.vue
    │   ├── EducationList.vue
    │   ├── SkillsForm.vue
    │   ├── ProjectsList.vue
    │   ├── ImageUpload.vue
    │   ├── ResumePreview.vue
    │   └── RichTextEditor.vue    # TipTap 富文本编辑器
    ├── composables/
    │   └── useResume.js
    ├── utils/
    │   └── export.js
    └── data/
        └── defaultResume.js
```

## License

MIT
