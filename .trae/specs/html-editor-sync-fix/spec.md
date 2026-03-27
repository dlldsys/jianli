# HTML 编辑器预览同步修复 Spec

## Why
HTML 编辑器（Monaco Editor）中修改 HTML 内容时，右侧预览 iframe 不同步更新，用户体验差。

## What Changes
- 修复 `HtmlEditor.vue` 中的 `updatePreview` 函数，移除不必要的 `nextTick` 包装
- 使 iframe 预览实时同步编辑器内容变化

## Impact
- Affected specs: HTML 编辑模式实时预览功能
- Affected code: `src/components/HtmlEditor.vue`

## ADDED Requirements
无

## MODIFIED Requirements
### Requirement: HTML 编辑器实时预览同步
**原行为**: 使用 `nextTick()` 导致预览更新延迟或不同步
**新行为**: 移除 `nextTick()`，编辑器内容变化时立即更新预览 iframe

#### Scenario: 编辑器内容变化
- **WHEN** 用户在 Monaco Editor 中修改 HTML 内容
- **THEN** 右侧 iframe 预览应立即（同步）更新显示新内容

## REMOVED Requirements
无
