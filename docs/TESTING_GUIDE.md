# Storybook 组件测试完全指南

## 核心问题解答

### Q: 如何测试 Storybook 中开发的组件？
**A:** 有多种测试方法，每种都有其用途：
1. **Story 作为测试用例** - 使用 Storybook 的交互测试
2. **单元测试** - 使用 Vitest 测试组件逻辑
3. **浏览器测试** - 使用 Playwright 进行真实浏览器测试
4. **可访问性测试** - 使用 a11y 插件自动检查

### Q: 还需要写单元测试用例吗？
**A:** 视情况而定：
- **Story 已经是测试** - 每个 Story 都是一个测试用例
- **复杂逻辑需要单元测试** - 如状态管理、复杂计算等
- **不是重复劳动** - Story 测试 UI，单元测试测试逻辑

## 测试金字塔

```
           ┌────────────────┐
           │  E2E 测试      │  少量，测试完整流程
           │  (Playwright)  │
           └────────────────┘
                  ▲
         ┌────────────────────┐
         │  集成测试          │  适量，测试组件协作
         │  (Storybook Test)  │
         └────────────────────┘
                  ▲
         ┌──────────────────────┐
         │  单元测试              │  大量，测试独立逻辑
         │  (Vitest)             │
         └──────────────────────┘
```

## 一、使用 Story 作为测试（推荐！）

### 核心理念

**每个 Story 本身就是一个视觉测试用例**

当你编写：
```typescript
export const Primary: Story = {
  args: {
    label: 'Button',
    primary: true,
  },
};
```

你实际上在说："这是一个测试用例，验证按钮在 primary=true 时的表现"

### 优势

✅ **零额外成本** - 开发组件时自然产生测试
✅ **可视化验证** - 直接看到组件的样子
✅ **文档即测试** - Story 同时是文档和测试
✅ **设计师/PM 可参与** - 非技术人员也能验证

### 示例：Button 组件的完整测试覆盖

```typescript
// src/stories/Button.stories.ts
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from '@storybook/test';
import { Button } from './Button';

const meta = {
  title: 'Example/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onClick: fn() // 自动跟踪点击事件
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// 测试用例 1：主要按钮样式
export const Primary: Story = {
  args: {
    primary: true,
    label: 'Primary Button',
  },
};

// 测试用例 2：次要按钮样式
export const Secondary: Story = {
  args: {
    primary: false,
    label: 'Secondary Button',
  },
};

// 测试用例 3：大尺寸按钮
export const Large: Story = {
  args: {
    size: 'large',
    label: 'Large Button',
  },
};

// 测试用例 4：小尺寸按钮
export const Small: Story = {
  args: {
    size: 'small',
    label: 'Small Button',
  },
};

// 测试用例 5：禁用状态
export const Disabled: Story = {
  args: {
    label: 'Disabled Button',
    disabled: true,
  },
};

// 测试用例 6：长文本处理
export const LongLabel: Story = {
  args: {
    label: 'This is a very long button label to test text overflow',
  },
};

// 测试用例 7：带图标
export const WithIcon: Story = {
  args: {
    label: '📧 Send Email',
    primary: true,
  },
};
```

### 在 Storybook 中验证

1. 启动 Storybook: `npm run storybook`
2. 浏览每个 Story
3. 检查视觉效果
4. 点击查看 Actions 面板（自动记录 onClick 等事件）
5. 使用 Accessibility 标签页检查可访问性

## 二、Story 的交互测试

### 添加交互测试到 Story

对于需要用户交互的测试，使用 `play` 函数：

```typescript
// src/stories/Button.stories.ts
import { expect, userEvent, within } from '@storybook/test';

// 测试用例：点击交互
export const Clickable: Story = {
  args: {
    label: 'Click Me',
    primary: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    // 模拟点击
    await userEvent.click(button);

    // 验证 onClick 被调用
    await expect(args.onClick).toHaveBeenCalled();
  },
};

// 测试用例：悬停效果
export const HoverEffect: Story = {
  args: {
    label: 'Hover Me',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    // 模拟悬停
    await userEvent.hover(button);

    // 可以检查样式变化等
  },
};
```

### 运行交互测试

在 Storybook 界面中：
1. 选择有 play 函数的 Story
2. 查看 Interactions 面板
3. 看到测试自动运行
4. 绿色 ✓ 表示通过，红色 ✗ 表示失败

## 三、Vitest 单元测试

### 何时需要单元测试？

仅在以下情况下编写单元测试：

❌ **不需要**：简单的展示组件（Story 已足够）
✅ **需要**：复杂的业务逻辑
✅ **需要**：状态管理逻辑
✅ **需要**：工具函数
✅ **需要**：数据转换逻辑

### 示例 1：测试组件逻辑

```typescript
// src/stories/Button.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  it('渲染正确的文本', () => {
    render(<Button label="测试按钮" />);
    expect(screen.getByRole('button')).toHaveTextContent('测试按钮');
  });

  it('点击时调用 onClick', async () => {
    const handleClick = vi.fn();
    render(<Button label="点击" onClick={handleClick} />);

    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('禁用时不响应点击', async () => {
    const handleClick = vi.fn();
    render(<Button label="禁用" disabled onClick={handleClick} />);

    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('应用正确的 CSS 类', () => {
    const { rerender } = render(<Button label="按钮" primary />);
    expect(screen.getByRole('button')).toHaveClass('storybook-button--primary');

    rerender(<Button label="按钮" primary={false} />);
    expect(screen.getByRole('button')).not.toHaveClass('storybook-button--primary');
  });
});
```

### 示例 2：测试工具函数

```typescript
// src/utils/formatters.ts
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
  }).format(amount);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}
```

```typescript
// src/utils/formatters.test.ts
import { describe, it, expect } from 'vitest';
import { formatCurrency, truncateText } from './formatters';

describe('formatCurrency', () => {
  it('格式化人民币', () => {
    expect(formatCurrency(100)).toBe('¥100.00');
    expect(formatCurrency(1234.56)).toBe('¥1,234.56');
  });

  it('处理负数', () => {
    expect(formatCurrency(-50)).toBe('-¥50.00');
  });
});

describe('truncateText', () => {
  it('不截断短文本', () => {
    expect(truncateText('Hello', 10)).toBe('Hello');
  });

  it('截断长文本', () => {
    expect(truncateText('Hello World!', 8)).toBe('Hello Wo...');
  });
});
```

### 运行单元测试

```bash
# 运行所有测试
npx vitest

# 监视模式（自动重新运行）
npx vitest --watch

# 生成覆盖率报告
npx vitest --coverage
```

## 四、使用 Storybook Test（高级）

### 基于 Story 运行自动化测试

项目已配置 `@storybook/addon-vitest`，可以将 Story 作为测试用例运行：

```typescript
// src/stories/Button.test.ts
import { describe, it, expect } from 'vitest';
import { composeStories } from '@storybook/react-vite';
import * as stories from './Button.stories';

// 将所有 Story 转换为可测试的组件
const { Primary, Secondary, Disabled } = composeStories(stories);

describe('Button Stories', () => {
  it('Primary story 渲染成功', async () => {
    const { container } = Primary.render();
    expect(container.querySelector('button')).toBeTruthy();
  });

  it('Disabled story 禁用按钮', async () => {
    const { container } = Disabled.render();
    const button = container.querySelector('button');
    expect(button).toHaveAttribute('disabled');
  });
});
```

### 优势

✅ **复用 Story** - 不需要重复设置组件 props
✅ **保持同步** - Story 变化，测试自动更新
✅ **减少代码** - 一套代码，多种用途

## 五、Playwright 浏览器测试

### 何时使用？

- 测试真实浏览器行为
- 测试复杂的用户交互流程
- 跨浏览器兼容性测试
- E2E 场景

### 示例：测试登录表单

```typescript
// tests/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('登录表单', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('成功登录', async ({ page }) => {
    // 输入用户名
    await page.fill('input[name="username"]', 'testuser');

    // 输入密码
    await page.fill('input[name="password"]', 'password123');

    // 点击登录按钮
    await page.click('button[type="submit"]');

    // 验证跳转到首页
    await expect(page).toHaveURL('http://localhost:5173/dashboard');

    // 验证显示欢迎消息
    await expect(page.locator('text=欢迎')).toBeVisible();
  });

  test('显示错误消息', async ({ page }) => {
    await page.fill('input[name="username"]', 'wrong');
    await page.fill('input[name="password"]', 'wrong');
    await page.click('button[type="submit"]');

    // 验证错误消息
    await expect(page.locator('.error-message')).toHaveText('用户名或密码错误');
  });

  test('禁用状态的按钮不可点击', async ({ page }) => {
    // 不输入任何内容
    const submitButton = page.locator('button[type="submit"]');

    // 验证按钮被禁用
    await expect(submitButton).toBeDisabled();
  });
});
```

### 运行 Playwright 测试

```bash
# 安装浏览器（首次）
npx playwright install

# 运行测试
npx playwright test

# 以 UI 模式运行
npx playwright test --ui

# 查看测试报告
npx playwright show-report
```

## 六、可访问性测试

### 自动化检查（已集成）

项目已配置 `@storybook/addon-a11y`，在 Storybook 中：

1. 打开任意 Story
2. 点击 "Accessibility" 标签页
3. 查看违规项（Violations）
4. 查看通过项（Passes）

### 常见问题和修复

```typescript
// ❌ 不好：缺少 aria-label
export const IconButton: Story = {
  args: {
    label: '🔍',
  },
};

// ✅ 好：添加无障碍标签
export const IconButton: Story = {
  args: {
    label: '🔍',
    'aria-label': '搜索',
  },
};
```

## 七、完整的测试策略

### 推荐的测试组合

| 组件类型 | Story | 交互测试 | 单元测试 | E2E |
|---------|-------|---------|---------|-----|
| 简单展示组件（Button） | ✅ 必须 | ✅ 推荐 | ❌ 不需要 | ❌ 不需要 |
| 表单组件（Input） | ✅ 必须 | ✅ 必须 | ✅ 推荐 | ❌ 不需要 |
| 复杂业务组件（UserCard） | ✅ 必须 | ✅ 必须 | ✅ 必须 | ❌ 不需要 |
| 页面组件（LoginPage） | ✅ 推荐 | ✅ 必须 | ❌ 不需要 | ✅ 必须 |
| 工具函数 | ❌ 不需要 | ❌ 不需要 | ✅ 必须 | ❌ 不需要 |

### 测试开发流程

```
1. 编写组件
   ↓
2. 编写 Story（自动测试 UI）
   ↓
3. 添加交互测试（如需要）
   ↓
4. 编写单元测试（复杂逻辑）
   ↓
5. 在 Storybook 中验证
   ↓
6. 运行自动化测试
   ↓
7. 集成到应用
   ↓
8. E2E 测试（完整流程）
```

## 八、实战示例：完整测试的组件

让我们创建一个带完整测试的 UserCard 组件：

### 组件实现

```typescript
// src/stories/UserCard.tsx
export interface UserCardProps {
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const UserCard = ({
  name,
  email,
  role,
  avatar,
  onEdit,
  onDelete,
}: UserCardProps) => {
  return (
    <div className="user-card" role="article">
      {avatar && <img src={avatar} alt={`${name}的头像`} />}
      <div className="user-info">
        <h3>{name}</h3>
        <p>{email}</p>
        <span className={`role role--${role}`}>{role}</span>
      </div>
      <div className="actions">
        {onEdit && (
          <button onClick={onEdit} aria-label={`编辑${name}`}>
            编辑
          </button>
        )}
        {onDelete && (
          <button onClick={onDelete} aria-label={`删除${name}`}>
            删除
          </button>
        )}
      </div>
    </div>
  );
};
```

### Story（视觉测试）

```typescript
// src/stories/UserCard.stories.ts
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, expect, userEvent, within } from '@storybook/test';
import { UserCard } from './UserCard';

const meta = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    onEdit: fn(),
    onDelete: fn(),
  },
} satisfies Meta<typeof UserCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// 视觉测试用例
export const Admin: Story = {
  args: {
    name: '张三',
    email: 'zhangsan@example.com',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
};

export const User: Story = {
  args: {
    name: '李四',
    email: 'lisi@example.com',
    role: 'user',
  },
};

// 交互测试用例
export const EditAction: Story = {
  args: {
    name: '王五',
    email: 'wangwu@example.com',
    role: 'user',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // 点击编辑按钮
    const editButton = canvas.getByLabelText('编辑王五');
    await userEvent.click(editButton);

    // 验证回调被调用
    await expect(args.onEdit).toHaveBeenCalled();
  },
};

export const DeleteAction: Story = {
  args: {
    name: '赵六',
    email: 'zhaoliu@example.com',
    role: 'user',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // 点击删除按钮
    const deleteButton = canvas.getByLabelText('删除赵六');
    await userEvent.click(deleteButton);

    // 验证回调被调用
    await expect(args.onDelete).toHaveBeenCalled();
  },
};
```

### 单元测试

```typescript
// src/stories/UserCard.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UserCard } from './UserCard';

describe('UserCard', () => {
  const defaultProps = {
    name: '测试用户',
    email: 'test@example.com',
    role: 'user' as const,
  };

  it('渲染用户信息', () => {
    render(<UserCard {...defaultProps} />);

    expect(screen.getByText('测试用户')).toBeInTheDocument();
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
    expect(screen.getByText('user')).toBeInTheDocument();
  });

  it('显示头像（如果提供）', () => {
    render(<UserCard {...defaultProps} avatar="avatar.jpg" />);

    const img = screen.getByAltText('测试用户的头像');
    expect(img).toHaveAttribute('src', 'avatar.jpg');
  });

  it('不显示头像（如果未提供）', () => {
    render(<UserCard {...defaultProps} />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('调用编辑回调', async () => {
    const onEdit = vi.fn();
    render(<UserCard {...defaultProps} onEdit={onEdit} />);

    await userEvent.click(screen.getByLabelText('编辑测试用户'));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it('调用删除回调', async () => {
    const onDelete = vi.fn();
    render(<UserCard {...defaultProps} onDelete={onDelete} />);

    await userEvent.click(screen.getByLabelText('删除测试用户'));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it('不显示按钮（如果未提供回调）', () => {
    render(<UserCard {...defaultProps} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
```

## 九、配置测试脚本

在 `package.json` 中添加：

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui"
  }
}
```

## 十、测试最佳实践

### ✅ 推荐做法

1. **Story 优先** - 先写 Story，自然产生测试
2. **测试用户行为** - 不测试实现细节
3. **有意义的测试名称** - 描述测试的目的
4. **独立的测试** - 每个测试不依赖其他测试
5. **覆盖边界情况** - 空值、极端值、错误状态

### ❌ 避免做法

1. **不要重复测试** - Story 已测试的不要再写单元测试
2. **不要测试实现** - 测试行为，不是内部逻辑
3. **不要过度 mock** - 尽量使用真实依赖
4. **不要忽略可访问性** - 每个组件都应该可访问
5. **不要只测试快乐路径** - 也要测试错误情况

## 总结

### 简单回答你的问题

**如何测试 Storybook 组件？**
- 每个 Story 就是一个测试用例
- 在 Storybook 界面中手动验证
- 使用 play 函数添加自动化交互测试

**需要写单元测试吗？**
- 简单展示组件：**不需要**（Story 足够）
- 复杂业务逻辑：**需要**（用 Vitest）
- 工具函数：**必须**（用 Vitest）

### 推荐工作流

```
开发组件 → 写 Story（视觉测试）→ 手动验证 → 添加交互测试（如需要）→ 写单元测试（复杂逻辑）→ 完成
```

**核心思想：Story 是第一层测试，单元测试是补充，不是替代。**
