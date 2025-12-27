# 测试快速入门

## 5 分钟上手测试

### 第一步：安装依赖

```bash
# 安装测试库（如果还没安装）
npm install --save-dev @testing-library/react @testing-library/user-event @testing-library/jest-dom happy-dom
```

### 第二步：运行示例测试

项目中已经有一个 Button 组件的测试示例：

```bash
# 运行测试
npm test

# 或使用监视模式（推荐）
npm run test:watch
```

你应该看到类似的输出：
```
✓ src/stories/Button.test.tsx (16)
  ✓ Button 组件 (16)
    ✓ 渲染 (3)
      ✓ 应该渲染按钮文本
      ✓ 应该渲染主要样式按钮
      ✓ 应该渲染次要样式按钮
    ✓ 尺寸 (3)
      ✓ 应该渲染小尺寸按钮
      ✓ 应该渲染中等尺寸按钮（默认）
      ✓ 应该渲染大尺寸按钮
    ...
```

### 第三步：在 Storybook 中查看组件

```bash
# 启动 Storybook
npm run storybook
```

访问 http://localhost:6006：
1. 点击左侧的 "Example/Button"
2. 查看不同的 Story（Primary、Secondary、Large、Small）
3. 点击 "Accessibility" 标签查看可访问性检查
4. 点击 "Actions" 标签查看点击事件记录

## 理解测试的三个层次

### 层次 1：Story = 视觉测试（最重要！）

```typescript
// src/stories/Button.stories.ts
export const Primary: Story = {
  args: {
    primary: true,
    label: 'Primary Button',
  },
};
```

✅ **已经是测试了！** 你可以在 Storybook 中看到这个按钮长什么样

### 层次 2：交互测试（可选）

```typescript
export const Clickable: Story = {
  args: {
    label: 'Click Me',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onClick).toHaveBeenCalled();
  },
};
```

✅ 自动测试用户交互

### 层次 3：单元测试（仅在需要时）

```typescript
// src/stories/Button.test.tsx
it('点击时应该调用 onClick 回调', async () => {
  const handleClick = vi.fn();
  render(<Button label="可点击" onClick={handleClick} />);
  await userEvent.click(screen.getByRole('button'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

✅ 测试复杂的业务逻辑

## 何时使用哪种测试？

### 简单组件（如 Button）

```
Story ✅ 必须
  ↓
交互测试 ✅ 推荐
  ↓
单元测试 ❌ 可选（Story 已足够）
```

**示例：**
```bash
# 只需要在 Storybook 中查看
npm run storybook

# 不需要单元测试，因为：
# - Story 已经测试了渲染
# - Actions 面板已经测试了点击
# - Accessibility 已经测试了可访问性
```

### 复杂组件（如 Form、Modal）

```
Story ✅ 必须
  ↓
交互测试 ✅ 必须
  ↓
单元测试 ✅ 必须
```

**示例：**
```typescript
// 1. Story - 测试外观
export const LoginForm: Story = {
  args: { /* ... */ },
};

// 2. 交互测试 - 测试用户操作
export const FormSubmit: Story = {
  play: async ({ canvasElement }) => {
    // 填写表单并提交
  },
};

// 3. 单元测试 - 测试验证逻辑
it('应该验证邮箱格式', () => {
  // 测试复杂的验证逻辑
});
```

## 实战练习

### 练习 1：为现有组件添加测试

给 Header 组件添加测试：

```typescript
// src/stories/Header.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from './Header';

describe('Header', () => {
  it('应该渲染用户名', () => {
    render(<Header user={{ name: '张三' }} onLogin={vi.fn()} onLogout={vi.fn()} />);
    expect(screen.getByText('欢迎，张三！')).toBeInTheDocument();
  });

  it('未登录时显示登录按钮', () => {
    render(<Header onLogin={vi.fn()} onLogout={vi.fn()} />);
    expect(screen.getByText('登录')).toBeInTheDocument();
  });

  // 添加更多测试...
});
```

### 练习 2：创建带测试的新组件

创建一个计数器组件：

**1. 创建组件**
```typescript
// src/stories/Counter.tsx
import { useState } from 'react';

export const Counter = ({ initialCount = 0 }) => {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <p>计数: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
      <button onClick={() => setCount(count - 1)}>减少</button>
      <button onClick={() => setCount(0)}>重置</button>
    </div>
  );
};
```

**2. 创建 Story**
```typescript
// src/stories/Counter.stories.ts
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Counter } from './Counter';

const meta = {
  title: 'Example/Counter',
  component: Counter,
} satisfies Meta<typeof Counter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithInitialValue: Story = {
  args: {
    initialCount: 10,
  },
};
```

**3. 创建测试**
```typescript
// src/stories/Counter.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter';

describe('Counter', () => {
  it('应该从 0 开始', () => {
    render(<Counter />);
    expect(screen.getByText('计数: 0')).toBeInTheDocument();
  });

  it('点击增加按钮应该增加计数', async () => {
    render(<Counter />);
    await userEvent.click(screen.getByText('增加'));
    expect(screen.getByText('计数: 1')).toBeInTheDocument();
  });

  it('点击减少按钮应该减少计数', async () => {
    render(<Counter />);
    await userEvent.click(screen.getByText('减少'));
    expect(screen.getByText('计数: -1')).toBeInTheDocument();
  });

  it('点击重置按钮应该重置为 0', async () => {
    render(<Counter initialCount={5} />);
    expect(screen.getByText('计数: 5')).toBeInTheDocument();

    await userEvent.click(screen.getByText('重置'));
    expect(screen.getByText('计数: 0')).toBeInTheDocument();
  });
});
```

**4. 运行测试**
```bash
npm run test:watch
```

## 常用测试命令

```bash
# 运行所有测试（一次）
npm test

# 监视模式（自动重新运行）
npm run test:watch

# UI 模式（可视化界面）
npm run test:ui

# 生成覆盖率报告
npm run test:coverage

# 运行 E2E 测试
npm run test:e2e
```

## 测试覆盖率目标

不要追求 100% 覆盖率！合理的目标：

| 组件类型 | Story | 单元测试覆盖率 |
|---------|-------|--------------|
| UI 组件 | 100% | 60-70% |
| 业务组件 | 100% | 80-90% |
| 工具函数 | N/A | 90-100% |

**记住：Story 本身就是测试，已经覆盖了大部分 UI 逻辑！**

## 常见问题

### Q: 为什么测试运行失败？

确保安装了测试依赖：
```bash
npm install --save-dev @testing-library/react @testing-library/user-event @testing-library/jest-dom happy-dom
```

### Q: 如何调试测试？

使用 UI 模式：
```bash
npm run test:ui
```

或在测试中添加 `screen.debug()`：
```typescript
it('测试', () => {
  render(<Button label="测试" />);
  screen.debug(); // 打印当前 DOM
});
```

### Q: Story 和单元测试有什么区别？

| 维度 | Story | 单元测试 |
|------|-------|---------|
| 目的 | 视觉测试 + 文档 | 逻辑测试 |
| 运行环境 | Storybook 浏览器 | Vitest Node/浏览器 |
| 谁来看 | 所有人 | 开发者 |
| 自动化 | 半自动 | 全自动 |

## 下一步

1. ✅ 查看 [完整测试指南](./TESTING_GUIDE.md)
2. ✅ 为你的组件编写第一个测试
3. ✅ 在 Storybook 中查看组件
4. ✅ 运行 `npm test` 验证测试通过

**记住：先写 Story，再考虑是否需要单元测试！**
