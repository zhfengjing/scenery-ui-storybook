# 应用与 Storybook 的关系说明

## 核心概念

### 什么是 Storybook？

Storybook 是一个**组件开发和文档工具**，用于：
- 独立开发 UI 组件（与应用隔离）
- 可视化展示组件的各种状态
- 自动生成组件文档
- 进行组件测试
- 团队协作和设计评审

### 什么是应用（App）？

应用是你的**最终产品**，它会：
- 使用 Storybook 中开发的组件
- 组装组件形成完整的页面和功能
- 处理业务逻辑、路由、状态管理等
- 最终交付给用户使用

## 为什么放在一起？

将应用和 Storybook 放在同一个项目中有以下优势：

### 1. 组件复用

```
同一套组件代码
    ↓
    ├─→ Storybook：组件开发和展示
    └─→ App：实际应用中使用
```

**示例：**
```typescript
// src/stories/Button.tsx
// 这个组件既可以在 Storybook 中展示，也可以在 App 中使用
export const Button = ({ label, onClick }) => {
  return <button onClick={onClick}>{label}</button>
}

// 在 Storybook 中使用
// src/stories/Button.stories.ts
export const Primary: Story = {
  args: { label: 'Click me' }
}

// 在应用中使用
// src/App.tsx
import { Button } from './stories/Button'
function App() {
  return <Button label="提交" onClick={handleSubmit} />
}
```

### 2. 开发流程优化

```
传统开发流程：
写组件 → 启动整个应用 → 测试 → 调试 → 重复
（每次都要加载整个应用，慢且依赖复杂）

Storybook 流程：
写组件 → Storybook 中即时预览 → 测试各种状态 → 完成后集成到应用
（独立开发，快速迭代，无需启动完整应用）
```

### 3. 组件驱动开发（CDD）

```
1. 在 Storybook 中开发组件（自底向上）
   ↓
2. 确保组件在各种状态下都正常工作
   ↓
3. 组件完成后，在应用中组装使用
```

### 4. 共享配置和依赖

两者共享：
- TypeScript 配置
- npm 依赖包
- ESLint 规则
- 构建工具（Vite）
- 组件源代码

### 5. 一致性保证

- 在 Storybook 中开发的组件，直接在应用中使用
- 确保文档中展示的组件与实际使用的完全一致
- 避免文档与代码脱节

## 两者如何协作？

### 目录结构说明

```
src/
├── stories/              # 组件库（Storybook 和 App 共享）
│   ├── Button.tsx        # 组件实现
│   ├── Button.stories.ts # Storybook 展示
│   ├── Header.tsx
│   └── Page.tsx
│
├── App.tsx               # 应用入口（仅 App 使用）
└── main.tsx             # 应用启动文件
```

### 运行模式

#### 模式一：Storybook 开发模式
```bash
npm run storybook
# 访问 http://localhost:6006
```

**用途：**
- 开发新组件
- 测试组件的各种状态（不同 props、交互等）
- 查看组件文档
- 进行可访问性检查
- 运行组件测试

**Storybook 读取的文件：**
- `src/**/*.stories.ts` - 组件故事
- `src/**/*.tsx` - 组件实现
- `.storybook/` - Storybook 配置

#### 模式二：应用开发模式
```bash
npm run dev
# 访问 http://localhost:5173
```

**用途：**
- 开发完整的应用功能
- 集成各个组件
- 测试业务流程
- 路由、状态管理等应用级功能

**应用读取的文件：**
- `src/main.tsx` - 入口
- `src/App.tsx` - 应用组件
- `src/stories/*.tsx` - 引用的组件
- `index.html` - HTML 模板

## 实际开发工作流

### 场景一：开发新组件

```bash
# 1. 启动 Storybook
npm run storybook

# 2. 创建组件
# src/stories/Card.tsx
export const Card = ({ title, content }) => { ... }

# 3. 创建 Story
# src/stories/Card.stories.ts
export const Default: Story = {
  args: { title: '标题', content: '内容' }
}

# 4. 在 Storybook 中实时查看和调试

# 5. 组件完成后，在应用中使用
# src/App.tsx
import { Card } from './stories/Card'
```

### 场景二：开发应用功能

```bash
# 1. 如果需要新组件，先在 Storybook 中开发
npm run storybook

# 2. 组件就绪后，开发应用功能
npm run dev

# 3. 在应用中导入和使用组件
import { Button } from './stories/Button'
import { Header } from './stories/Header'
import { Card } from './stories/Card'
```

## 典型使用场景

### 场景对比

| 场景 | 使用工具 | 说明 |
|------|---------|------|
| 开发通用按钮组件 | Storybook | 独立开发，测试各种样式和状态 |
| 开发登录页面 | App + Storybook | 先在 Storybook 开发表单组件，再在 App 中组装登录页 |
| 调试组件样式 | Storybook | 快速切换不同状态，无需在应用中导航 |
| 测试业务流程 | App | 完整的用户流程测试 |
| 展示给设计师/PM | Storybook | 可视化展示所有组件和状态 |
| 编写组件文档 | Storybook | 自动生成文档，包含使用示例 |

## 是否可以分离？

### 可以分离的情况

**独立组件库项目：**
```
ui-components/          # 纯组件库
├── src/
│   └── components/
├── .storybook/
└── package.json        # 发布为 npm 包

my-app/                 # 使用组件库的应用
├── src/
└── package.json        # 依赖: "ui-components": "^1.0.0"
```

**优点：**
- 组件库可以在多个项目中复用
- 清晰的关注点分离
- 独立的版本管理

**缺点：**
- 开发流程复杂（需要 link 或发布）
- 调试困难
- 适合成熟的、稳定的组件库

### 当前项目（放在一起）适用场景

当前配置适合：
- 单一项目开发
- 组件和应用紧密配合
- 快速迭代
- 小型团队
- 学习和实验

## 最佳实践建议

### 1. 组件放置原则

```typescript
// ✅ 推荐：可复用的组件放在 stories/
src/stories/Button.tsx
src/stories/Card.tsx
src/stories/Header.tsx

// ✅ 推荐：应用特定的页面组件放在 App
src/pages/LoginPage.tsx
src/pages/Dashboard.tsx

// ❌ 不推荐：业务逻辑组件放在 stories/
src/stories/LoginForm.tsx  // 这应该在 App 中
```

### 2. 先 Storybook 后 App

```bash
# 开发流程
1. npm run storybook   # 开发和测试组件
2. 组件稳定后再集成到应用
3. npm run dev         # 测试应用功能
```

### 3. 保持组件纯粹

```typescript
// ✅ 好的组件（适合 Storybook）
export const Button = ({ label, onClick, variant }) => {
  return <button className={variant} onClick={onClick}>{label}</button>
}

// ❌ 不好的组件（包含业务逻辑）
export const LoginButton = () => {
  const navigate = useNavigate()  // 依赖路由
  const { login } = useAuth()     // 依赖认证上下文
  // ... 业务逻辑
}
```

### 4. 测试策略

```typescript
// Storybook 中测试
- 组件渲染
- UI 状态
- 用户交互
- 可访问性

// App 中测试
- 端到端流程
- 集成测试
- 业务逻辑
```

## 项目演进路径

### 阶段一：当前阶段（单体项目）
```
scenery-ui-storybook/
├── src/
│   ├── stories/      # 组件 + Storybook
│   └── App.tsx       # 应用
└── package.json
```

### 阶段二：组件库成熟后（可选）
```
packages/
├── ui/               # 独立组件库包
│   ├── src/
│   ├── .storybook/
│   └── package.json
└── app/              # 应用包
    ├── src/
    └── package.json
```

## 总结

### 为什么放在一起？

1. **开发效率**：共享代码和配置，快速迭代
2. **一致性**：确保文档和实际代码同步
3. **简化工作流**：一个仓库，一套工具链
4. **适合小型项目**：无需复杂的多包管理

### 何时考虑分离？

- 组件库需要在多个项目中复用
- 团队规模较大，需要独立维护
- 组件库已经成熟稳定
- 需要独立的版本发布周期

### 核心理念

**Storybook 是组件的"工作台"，App 是组件的"舞台"**

- 在工作台上打磨每一个零件（组件）
- 在舞台上组装成完整的产品（应用）
- 两者相辅相成，共同构建高质量的前端项目
