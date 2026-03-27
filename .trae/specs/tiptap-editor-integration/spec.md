# TipTap 富文本编辑器集成 Spec

## Why
当前简历编辑器存在以下问题：
1. Markdown 和 HTML 编辑器的双向同步不完整（缺少 education、projects 字段解析）
2. 手动解析 Markdown/HTML 容易出错，用户体验差
3. 三种编辑模式（表单、Markdown、HTML）之间同步逻辑复杂，维护成本高

## What Changes
- 用 TipTap 富文本编辑器替换现有的 Markdown 和 HTML 编辑器
- TipTap 是 WYSIWYG 编辑器，用户直接编辑格式，不需要学习 Markdown 语法
- 只需一个编辑器解决所有问题，简化架构

## Impact
- Affected specs: 编辑模式功能
- Affected code:
  - 删除 `src/components/MarkdownEditor.vue`
  - 删除 `src/components/HtmlEditor.vue`
  - 新增 `src/components/RichTextEditor.vue`
  - 修改 `src/App.vue`（移除旧的编辑器 tab）

## ADDED Requirements
### Requirement: TipTap 富文本编辑器
系统应提供基于 TipTap 的所见即所得（WYSIWYG）编辑器，支持：

#### Scenario: 富文本编辑
- **WHEN** 用户在 TipTap 编辑器中编辑简历内容
- **THEN** 编辑器应支持以下格式：
  - 标题（h1, h2, h3）
  - 粗体、斜体
  - 有序列表、无序列表
  - 链接
  - 水平分割线

#### Scenario: 实时预览
- **WHEN** 用户在编辑器中输入内容
- **THEN** 右侧预览面板应实时显示渲染后的效果

#### Scenario: 持久化存储
- **WHEN** 用户编辑内容后
- **THEN** 内容应保存到简历数据结构中，支持导出 PDF/Word

## MODIFIED Requirements
### Requirement: 编辑模式简化
**原行为**: 三种编辑模式（表单、Markdown、HTML），同步复杂
**新行为**: 两种编辑模式（表单、富文本），数据直接同步

## REMOVED Requirements
### Requirement: Markdown 编辑模式
**Reason**: TipTap 编辑器本身支持富文本格式，无需单独 Markdown 编辑器
**Migration**: 用户可直接使用 TipTap 编辑器进行格式化编辑

### Requirement: HTML 编辑模式
**Reason**: TipTap 输出 HTML，无需单独的 HTML 源码编辑器
**Migration**: 如需查看/编辑 HTML 源码，可添加"源码预览"功能
