# 每日计划 Daily Planner PWA

一个手机端每日计划管理应用，支持三个分类（主业、副业、生活）的待办事项管理。

## 功能特性

- 📋 **三分类管理**：主业（蓝色）、副业（绿色）、生活（橙色），颜色区分一目了然
- 🔄 **任务顺延**：未完成任务自动顺延到次日
- 🔁 **周期任务**：支持每天/每周/每月的重复任务
- ⏰ **主业时间轴**：主业专属的分时段时间轴视图（06:00-23:00）
- 📝 **每日心得**：记录每日总结和反思
- 📤 **导出功能**：按日期范围导出为文本文件
- 🌙 **暗色模式**：支持亮色/暗色模式切换
- 📱 **PWA 支持**：可添加到手机主屏幕，离线使用

## 快速开始

### 1. 安装依赖

确保已安装 [Node.js](https://nodejs.org/) (v18+)。

```bash
cd daily-planner-pwa
npm install
```

### 2. 生成 PWA 图标（可选）

在浏览器中打开 `scripts/generate-icons.html`，将生成的 PNG 图标保存到 `public/icons/` 目录。

### 3. 启动开发服务器

```bash
npm run dev
```

在浏览器中打开 http://localhost:5173

### 4. 构建生产版本

```bash
npm run build
npm run preview
```

## 技术栈

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Dexie.js (IndexedDB)
- date-fns
- vite-plugin-pwa

## 数据存储

所有数据存储在浏览器本地 IndexedDB 中，无需后端服务器。
数据仅在当前设备上可用，清除浏览器数据会导致数据丢失。
