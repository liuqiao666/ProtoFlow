# AI原型

![项目阶段](https://img.shields.io/badge/阶段-原型验证中-1677ff)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Ant Design](https://img.shields.io/badge/Ant%20Design-6-0170FE?logo=antdesign&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white)

> 一个基于 Axhub Make 工作流构建的 AI 原型协作项目，用于把需求逐步沉淀为文档、可运行原型、复用组件、主题资产与可交付成果。

## 快速导航

- [项目简介](#项目简介)
- [适合谁使用](#适合谁使用)
- [工作流总览](#工作流总览)
- [核心特点](#核心特点)
- [当前包含的内容](#当前包含的内容)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [目录结构](#目录结构)
- [推荐协作方式](#推荐协作方式)
- [相关文档](#相关文档)

## 项目简介

本项目面向产品经理、UI/UX 设计师、前端工程师以及参与协作的 AI Agent，目标不是“生成一张静态页面”，而是建立一套可持续复用的原型生产方式：

- 先明确需求与业务目标
- 再沉淀文档与页面规格
- 然后实现可运行原型
- 最后复用主题、组件和数据资产持续迭代

如果你希望在一个仓库内同时管理原型、文档、主题、组件和 AI 协作规则，这个项目就是一套可直接落地的实践样例。

## 适合谁使用

- **产品经理**：希望把需求文档快速转成可评审原型
- **设计师**：希望在统一主题与组件体系下持续迭代页面
- **前端工程师**：希望把原型、规范和实现放在同一套工程内维护
- **AI Agent 协作者**：希望在明确规则、明确上下文的前提下参与产出

## 工作流总览

```mermaid
flowchart LR
    A["需求与目标"] --> B["文档沉淀"]
    B --> C["spec.md 规格定义"]
    C --> D["原型与组件实现"]
    D --> E["主题与数据资产复用"]
    E --> F["预览、评审与交付"]
```

这个仓库强调“先定义、后实现、再沉淀复用资产”，适合持续迭代，而不是一次性生成页面。

## 核心特点

- **原型可运行**：不是截图，不是 PPT，而是可预览、可评审的页面原型
- **规格驱动开发**：通过 `spec.md` 先定义目标、结构、交互和视觉，再推进实现
- **文档代码同步**：强调文档、原型、主题和资源协同演进
- **多入口管理**：支持原型、组件、主题分别作为独立入口进行开发与构建
- **资产可复用**：通过主题、组件、数据表沉淀长期可复用能力
- **适合 AI 协作**：仓库内置工作流规则，方便 Agent 持续参与设计与开发

## 当前包含的内容

### 原型

- `src/prototypes/ad-investment-bi-dashboard/`：广告投入 BI 看板原型
- `src/prototypes/ai-complete/`：网页导出包与页面还原参考资产

### 组件

- `src/components/ref-button/`：轻量按钮交互组件
- `src/components/ref-line-chart/`：ECharts 折线图组件
- `src/components/side-menu/`：后台侧边菜单组件

### 主题

- `src/themes/antd-new/`：适合中后台、工作台、数据看板场景
- `src/themes/firecrawl/`：适合开发者工具类浅色界面
- `src/themes/trae-design/`：轻量主题资源

### 文档与模板

- `src/docs/project-overview.md`：项目级详细说明书
- `src/docs/templates/`：PRD、项目说明、页面地图、业务流程、数据模型等模板

## 推荐阅读路径

如果你是第一次进入仓库，建议按下面顺序阅读：

1. `README.md`
2. `AGENTS.md`
3. `src/docs/project-overview.md`
4. 目标页面或组件下的 `spec.md`
5. 对应的实现文件与主题规范

这样可以先理解项目边界，再理解具体页面和实现细节。

## 技术栈

- `React 18`
- `TypeScript 5`
- `Vite 5`
- `Tailwind CSS 4`
- `Ant Design 6`
- `ECharts 6`
- `Vitest`

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发环境

```bash
npm run dev
```

### 3. 构建全部产物

```bash
npm run build
```

### 4. 本地预览

```bash
npm run preview
```

### 5. 可选检查

```bash
npm run typecheck
npm test
```

## 目录结构

```text
.
├── src/
│   ├── common/        # 公共壳层、类型与运行时桥接
│   ├── components/    # 可复用组件
│   ├── prototypes/    # 可运行原型
│   ├── docs/          # 项目文档与模板
│   ├── themes/        # 主题设计系统
│   ├── database/      # 页面可直接消费的数据表
│   └── lib/           # 通用工具函数
├── scripts/           # 构建、转换、检查脚本
├── vite-plugins/      # 工作流相关的 Vite 扩展
├── skills/            # 项目技能与工作流资产
└── admin/             # 管理界面相关资源
```

## 推荐协作方式

1. 先阅读 `AGENTS.md`，理解仓库工作流和规则
2. 明确本次要处理的是原型、组件、主题还是文档
3. 如果是页面或组件开发，先补齐或更新对应 `spec.md`
4. 开发完成后同步更新相关文档
5. 使用预览、类型检查或测试进行基本验收

## 适用场景

- 产品方案快速原型验证
- 中后台页面和 BI 看板演示
- UI 规范、主题和组件的协同沉淀
- 多角色与 AI Agent 共同协作的原型型项目

## 相关文档

- 项目说明书：`src/docs/project-overview.md`
- 广告投入 BI 看板规格：`src/prototypes/ad-investment-bi-dashboard/spec.md`
- Ant Design 主题规范：`src/themes/antd-new/DESIGN.md`
- 数据表规范：`src/database/README.md`

## 仓库亮点速览

| 模块 | 当前状态 | 价值 |
|------|------|------|
| 原型 | 已有示例 | 可直接演示交互和信息结构 |
| 组件 | 已有基础组件 | 可复用常见交互能力 |
| 主题 | 已有多套主题 | 保证不同页面风格统一 |
| 文档 | 已有模板与说明书 | 支撑 AI 与多人协作 |
| 数据 | 已有规范 | 为后续演示数据接入留好边界 |

## 后续计划

- 补齐页面地图、信息架构和业务流程等项目级文档
- 为核心原型补充可复用数据表
- 持续扩展通用组件库和主题能力
- 完善更稳定的验收与交付流程

## 说明

本仓库更适合作为“原型工作流项目”来理解，而不是一个单纯的前端页面项目。  
如果你想快速理解整体定位，建议先阅读 `src/docs/project-overview.md`；如果你要直接参与开发，建议先从 `AGENTS.md` 和目标页面的 `spec.md` 开始。
