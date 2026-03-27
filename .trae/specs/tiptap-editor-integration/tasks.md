# Tasks

- [ ] Task 1: 安装 TipTap 依赖
  - 安装 @tiptap/vue-3（Vue 3 集成）
  - 安装 @tiptap/starter-kit（基础功能）
  - 安装 @tiptap/extension-placeholder（占位符）
  - 安装 @tiptap/extension-link（链接扩展）
  - 安装 @tiptap/extension-underline（下划线扩展）
  - 安装 @tiptap/extension-text-align（文本对齐）
  - 安装 @tiptap/extension-color（颜色扩展）
  - 安装 @tiptap/extension-text-style（文字样式）
  - 安装 @tiptap/extension-horizontal-rule（水平线）
  - 安装 @tiptap/pm（ProseMirror 核心）

- [ ] Task 2: 创建 RichTextEditor.vue 组件
  - 使用 TipTap 创建富文本编辑器
  - 配置工具栏：标题、粗体、斜体、下划线、列表、链接、对齐、颜色、水平线
  - 左右分栏：左侧编辑器 + 右侧实时预览
  - 与现有简历数据模型集成
  - 支持 placeholder 占位符提示

- [ ] Task 3: 修改 App.vue
  - 移除 Markdown 和 HTML tab
  - 添加"富文本" tab
  - 使用新的 RichTextEditor 组件

- [ ] Task 4: 删除旧编辑器组件
  - 删除 MarkdownEditor.vue
  - 删除 HtmlEditor.vue

- [ ] Task 5: 测试验证
  - 测试编辑器基本功能
  - 测试预览同步
  - 测试 PDF/Word 导出

# Task Dependencies
- Task 2 依赖 Task 1（需要先安装依赖）
- Task 3 依赖 Task 2（需要先创建组件）
- Task 4 依赖 Task 3（需要在 App.vue 中移除后才能删除）
