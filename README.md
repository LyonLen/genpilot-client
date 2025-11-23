# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

## 项目结构

项目遵循有组织的目录结构，以分离关注点并提高可维护性：

```
src/
├── api/                # API 相关代码
│   ├── services/       # 不同领域的服务文件
│   ├── types/          # API 数据的类型定义
│   └── utils/          # API 处理的工具函数
├── components/         # 可复用的 Vue 组件
│   ├── article/        # 文章相关组件
│   ├── dashboard/      # 仪表板特定组件
│   └── layout/         # 布局组件（例如：侧边栏）
├── router/             # 路由配置
├── stores/             # 用于状态管理的 Pinia stores
├── views/              # 页面组件
│   ├── dashboard/      # 仪表板页面
│   ├── help/           # 帮助页面
│   └── settings/       # 设置页面
├── App.vue             # 主应用程序组件
├── main.ts             # 应用程序入口点
└── vite-env.d.ts       # Vite 环境类型定义

tests/                  # 测试文件
├── views/              # 视图组件测试
└── setup.ts            # 测试设置配置
```