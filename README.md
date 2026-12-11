# 🚀 企业管理控制台 (Vue Admin)

一个基于 Vue 3 + TypeScript + Element Plus 开发的企业级后台管理系统，具备完整的路由鉴权、数据看板与业务 CRUD 闭环。

👉 **[点击这里，在线体验](https://darling-choux-116fd3.netlify.app)**
_(注：任意输入账号密码即可登录体验)_

## ✨ 核心功能

- **🔐 登录与路由鉴权**：基于 Vue Router 的全局前置守卫 (`beforeEach`)，未登录状态下强行访问内部页面将被拦截并重定向至登录页。
- **📊 数据可视化看板**：集成 ECharts，包含数据统计卡片与平滑折线图，直观展示系统访问量趋势。
- **📝 复杂表格与 CRUD**：基于 Element Plus 封装的动态数据表格，支持真实 API 数据拉取、前端分页、模糊搜索，以及完整的增删改查功能。
- **📋 企业级表单校验**：使用 Element Plus 的 Form Rules 进行严格的输入校验，包含必填项与正则/类型约束。
- **🧩 高级组件化封装**：将“新增/编辑弹窗”抽离为独立的 `UserForm` 组件，通过 `defineExpose` 与 `emit` 实现父子组件的高效通信。
- **💡 TypeScript 强类型约束**：全项目引入 TS，使用 `interface` 定义数据模型，提升代码可维护性。

## 🛠️ 技术栈

- **前端框架**：Vue 3 (Composition API) + TypeScript + Vite
- **路由管理**：Vue Router 4
- **状态管理**：Pinia
- **UI 组件库**：Element Plus
- **网络请求**：Axios
- **数据可视化**：ECharts
- **代码规范**：ESLint + Prettier
- **部署上线**：Netlify

## 🚀 本地运行指南

1. 克隆项目到本地：
   ```bash
   git clone https://github.com/weng-feng/vue-admin.git
   ```
