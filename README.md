# Scenery UI Storybook

一个基于 React + TypeScript + Vite + Storybook 的现代化 UI 组件库开发项目。

## 项目简介

本项目是一个用于开发、测试和展示 UI 组件的 Storybook 工作空间。采用现代化的前端技术栈，提供了完整的组件开发环境，包括组件文档、可视化测试、无障碍性检查等功能。

### 应用与 Storybook 的关系

本项目同时包含：
- **Storybook**：组件开发和文档平台（`npm run storybook`）
- **应用（App）**：实际的前端应用（`npm run dev`）

两者共享同一套组件代码，实现组件驱动开发（CDD）：
1. 在 Storybook 中独立开发和测试组件
2. 在应用中组装和使用这些组件

详细说明请查看：[应用与 Storybook 关系说明](./docs/APP_AND_STORYBOOK.md)

## 主要特性

- **现代化技术栈**：基于 React 19、TypeScript、Vite 构建
- **Storybook 集成**：提供完善的组件开发和文档环境
- **组件驱动开发**：独立开发和测试 UI 组件
- **测试支持**：集成 Vitest 和 Playwright 进行单元测试和 E2E 测试
- **无障碍性检查**：内置 a11y 插件，确保组件的可访问性
- **热模块替换**：开发时支持 HMR，提升开发效率
- **类型安全**：完整的 TypeScript 类型检查
- **代码规范**：ESLint 配置，保证代码质量

## 技术栈

- **核心框架**：React 19.2.0
- **开发语言**：TypeScript 5.9.3
- **构建工具**：Vite 7.2.4
- **组件文档**：Storybook 10.1.10
- **测试工具**：Vitest 4.0.16、Playwright 1.57.0
- **代码规范**：ESLint 9.39.1

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
npm install
```

### 开发模式

启动 Storybook 开发服务器：

```bash
npm run storybook
```

访问 http://localhost:6006 查看组件文档和示例。

启动 Vite 开发服务器（用于应用开发）：

```bash
npm run dev
```

### 构建

构建 TypeScript 和应用：

```bash
npm run build
```

构建 Storybook 静态文件：

```bash
npm run build-storybook
```

### 预览

预览构建后的应用：

```bash
npm run preview
```

### 代码检查

运行 ESLint 检查代码：

```bash
npm run lint
```

## 项目结构

```
scenery-ui-storybook/
├── .storybook/           # Storybook 配置文件
│   ├── main.ts          # Storybook 主配置
│   ├── preview.ts       # 预览配置
│   └── vitest.setup.ts  # Vitest 测试配置
├── src/                 # 源代码目录
│   ├── stories/         # Storybook 故事文件
│   │   ├── Button.tsx   # 按钮组件
│   │   ├── Header.tsx   # 头部组件
│   │   ├── Page.tsx     # 页面组件
│   │   └── *.stories.ts # 组件故事
│   ├── App.tsx          # 应用主组件
│   └── main.tsx         # 应用入口
├── public/              # 静态资源
├── index.html           # HTML 入口文件
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
├── vite.config.ts       # Vite 配置
└── eslint.config.js     # ESLint 配置
```

## 开发指南

### 创建新组件

1. 在 `src/stories/` 目录下创建组件文件，例如 `MyComponent.tsx`
2. 创建对应的样式文件 `my-component.css`（可选）
3. 创建 Story 文件 `MyComponent.stories.ts`
4. 在 Story 文件中定义组件的各种状态和用例

### Story 示例

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { MyComponent } from './MyComponent';

const meta = {
  title: 'Example/MyComponent',
  component: MyComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    // 组件 props
  },
};
```

### 测试

本项目集成了多种测试工具：

- **Vitest**：用于单元测试和组件测试
- **Playwright**：用于浏览器端测试和 E2E 测试
- **@storybook/addon-vitest**：在 Storybook 中运行测试

### 无障碍性检查

项目集成了 `@storybook/addon-a11y` 插件，可以在 Storybook 界面中查看组件的可访问性问题。

## 可用脚本

### 开发和构建

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Vite 开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览构建结果 |
| `npm run lint` | 运行 ESLint 检查 |

### Storybook

| 命令 | 说明 |
|------|------|
| `npm run storybook` | 启动 Storybook 开发服务器 |
| `npm run build-storybook` | 构建 Storybook 静态文件 |

### 测试

| 命令 | 说明 |
|------|------|
| `npm test` | 运行所有单元测试 |
| `npm run test:watch` | 监视模式运行测试 |
| `npm run test:ui` | UI 模式运行测试 |
| `npm run test:coverage` | 生成测试覆盖率报告 |
| `npm run test:e2e` | 运行 E2E 测试 |
| `npm run test:e2e:ui` | UI 模式运行 E2E 测试 |

## 扩展 ESLint 配置

如果需要启用类型感知的 lint 规则，可以更新 `eslint.config.js`：

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      // 或使用更严格的规则
      tseslint.configs.strictTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

## 部署

### 部署 Storybook

构建后的 Storybook 静态文件位于 `storybook-static/` 目录，可以部署到任何静态网站托管服务：

```bash
npm run build-storybook
```

推荐的托管平台：
- Chromatic（Storybook 官方推荐）
- Vercel
- Netlify
- GitHub Pages

### 部署应用

构建应用后，产物位于 `dist/` 目录：

```bash
npm run build
```

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

本项目为私有项目。

## 文档导航

📚 **完整文档请访问：[文档中心](./docs/README.md)**

核心文档：
- [应用与 Storybook 关系说明](./docs/APP_AND_STORYBOOK.md) - 详细解释为什么将应用和 Storybook 放在一起
- [使用示例](./docs/EXAMPLE_USAGE.md) - 完整的组件开发和应用集成示例（含代码）
- [项目架构](./docs/ARCHITECTURE.md) - 项目架构图解和技术栈详解
- [测试快速入门](./docs/TESTING_QUICKSTART.md) ⭐ - 5 分钟学会测试组件
- [测试完全指南](./docs/TESTING_GUIDE.md) - 深入掌握测试策略

## 相关链接

- [React 文档](https://react.dev/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [Vite 文档](https://vite.dev/)
- [Storybook 文档](https://storybook.js.org/)
- [Vitest 文档](https://vitest.dev/)
- [Playwright 文档](https://playwright.dev/)
