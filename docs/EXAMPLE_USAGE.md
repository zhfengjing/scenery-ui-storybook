# 使用示例：在应用中使用 Storybook 组件

## 实战示例：创建一个用户卡片

### 步骤 1：在 Storybook 中开发组件

首先，我们在 Storybook 中开发一个可复用的 `UserCard` 组件。

#### 创建组件文件

```typescript
// src/stories/UserCard.tsx
import './user-card.css';

export interface UserCardProps {
  /** 用户名 */
  name: string;
  /** 用户邮箱 */
  email: string;
  /** 头像 URL */
  avatar?: string;
  /** 用户角色 */
  role?: 'admin' | 'user' | 'guest';
  /** 点击回调 */
  onClick?: () => void;
}

export const UserCard = ({
  name,
  email,
  avatar = 'https://via.placeholder.com/64',
  role = 'user',
  onClick,
}: UserCardProps) => {
  return (
    <div className={`user-card user-card--${role}`} onClick={onClick}>
      <img src={avatar} alt={name} className="user-card__avatar" />
      <div className="user-card__info">
        <h3 className="user-card__name">{name}</h3>
        <p className="user-card__email">{email}</p>
        <span className="user-card__role">{role}</span>
      </div>
    </div>
  );
};
```

#### 创建样式文件

```css
/* src/stories/user-card.css */
.user-card {
  display: flex;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s;
}

.user-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.user-card__avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}

.user-card__info {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.user-card__name {
  margin: 0 0 4px 0;
  font-size: 18px;
  font-weight: 600;
}

.user-card__email {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #666;
}

.user-card__role {
  display: inline-block;
  padding: 2px 8px;
  font-size: 12px;
  border-radius: 4px;
  background: #e0e0e0;
  width: fit-content;
}

.user-card--admin .user-card__role {
  background: #ff6b6b;
  color: white;
}

.user-card--user .user-card__role {
  background: #4ecdc4;
  color: white;
}

.user-card--guest .user-card__role {
  background: #95a5a6;
  color: white;
}
```

#### 创建 Storybook Stories

```typescript
// src/stories/UserCard.stories.ts
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { UserCard } from './UserCard';

const meta = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    role: {
      control: 'select',
      options: ['admin', 'user', 'guest'],
    },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof UserCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// 默认状态
export const Default: Story = {
  args: {
    name: '张三',
    email: 'zhangsan@example.com',
  },
};

// 管理员
export const Admin: Story = {
  args: {
    name: '李四',
    email: 'lisi@example.com',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
};

// 普通用户
export const RegularUser: Story = {
  args: {
    name: '王五',
    email: 'wangwu@example.com',
    role: 'user',
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
};

// 访客
export const Guest: Story = {
  args: {
    name: '游客',
    email: 'guest@example.com',
    role: 'guest',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
};

// 长文本测试
export const LongText: Story = {
  args: {
    name: '这是一个很长很长的用户名称用于测试',
    email: 'very.long.email.address@example.com',
    role: 'user',
  },
};
```

### 步骤 2：在 Storybook 中预览和调试

```bash
# 启动 Storybook
npm run storybook
```

访问 http://localhost:6006，你会看到：
- 所有定义的故事（Default、Admin、RegularUser 等）
- 可以切换不同的状态
- 可以在 Controls 面板中调整 props
- 自动生成的文档
- 无障碍性检查结果

### 步骤 3：在应用中使用组件

现在组件已经在 Storybook 中开发和测试完成，我们可以在应用中使用它。

#### 修改 App.tsx

```typescript
// src/App.tsx
import { useState } from 'react';
import { UserCard } from './stories/UserCard';
import { Button } from './stories/Button';
import './App.css';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  avatar: string;
}

function App() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // 模拟用户数据
  const users: User[] = [
    {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com',
      role: 'admin',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    {
      id: 2,
      name: '李四',
      email: 'lisi@example.com',
      role: 'user',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    {
      id: 3,
      name: '王五',
      email: 'wangwu@example.com',
      role: 'guest',
      avatar: 'https://i.pravatar.cc/150?img=3',
    },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>用户管理系统</h1>
        <p>使用 Storybook 组件构建的应用示例</p>
      </header>

      <main className="app-content">
        <section className="user-list">
          <h2>用户列表</h2>
          <div className="user-grid">
            {users.map((user) => (
              <UserCard
                key={user.id}
                name={user.name}
                email={user.email}
                role={user.role}
                avatar={user.avatar}
                onClick={() => setSelectedUser(user)}
              />
            ))}
          </div>
        </section>

        {selectedUser && (
          <aside className="user-detail">
            <h2>选中的用户</h2>
            <UserCard
              name={selectedUser.name}
              email={selectedUser.email}
              role={selectedUser.role}
              avatar={selectedUser.avatar}
            />
            <div className="actions">
              <Button
                label="编辑"
                onClick={() => alert(`编辑 ${selectedUser.name}`)}
                primary
              />
              <Button
                label="删除"
                onClick={() => alert(`删除 ${selectedUser.name}`)}
              />
              <Button
                label="取消"
                onClick={() => setSelectedUser(null)}
              />
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}

export default App;
```

#### 添加应用样式

```css
/* src/App.css */
.app {
  min-height: 100vh;
  background: #f5f5f5;
}

.app-header {
  background: white;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.app-header h1 {
  margin: 0 0 8px 0;
  color: #333;
}

.app-header p {
  margin: 0;
  color: #666;
}

.app-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 24px;
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.user-list h2 {
  margin: 0 0 16px 0;
}

.user-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.user-detail {
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;
  position: sticky;
  top: 24px;
}

.user-detail h2 {
  margin: 0 0 16px 0;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

@media (max-width: 1024px) {
  .app-content {
    grid-template-columns: 1fr;
  }

  .user-detail {
    position: static;
  }
}
```

### 步骤 4：运行应用

```bash
# 启动应用
npm run dev
```

访问 http://localhost:5173，你会看到一个使用 Storybook 组件构建的完整应用。

## 工作流总结

### 开发新功能的完整流程

```bash
# 1. 启动 Storybook（开发组件）
npm run storybook

# 在浏览器中：
# - 开发 UserCard 组件
# - 测试各种状态（admin、user、guest）
# - 检查无障碍性
# - 确保组件在所有情况下都正常工作

# 2. 组件完成后，启动应用（集成功能）
npm run dev

# 在应用中：
# - 导入 UserCard 组件
# - 在实际场景中使用
# - 测试业务流程
# - 确保与其他功能配合正常
```

## 关键优势

### 1. 独立开发
- 在 Storybook 中开发 UserCard 时，不需要启动整个应用
- 不需要模拟登录、路由等应用逻辑
- 专注于组件本身的功能和样式

### 2. 全面测试
在 Storybook 中可以轻松测试：
- ✅ 不同的角色（admin、user、guest）
- ✅ 有无头像的情况
- ✅ 长文本处理
- ✅ 点击交互
- ✅ 响应式布局
- ✅ 无障碍性

### 3. 文档自动生成
Storybook 自动生成：
- 组件 API 文档（Props 说明）
- 使用示例
- 交互式演示

### 4. 团队协作
- 设计师可以在 Storybook 中查看所有组件状态
- 产品经理可以验证交互逻辑
- 开发者可以查阅组件使用方法
- QA 可以进行组件级别的测试

### 5. 代码复用
- 同一个 `UserCard` 组件在多处使用
- 修改一次，所有地方生效
- 确保 UI 一致性

## 下一步

尝试自己创建一个组件：

1. 在 `src/stories/` 创建新组件
2. 编写 Stories
3. 在 Storybook 中测试
4. 在 App.tsx 中使用

**推荐练习：**
- 创建一个 `ProductCard` 商品卡片组件
- 创建一个 `Form` 表单组件
- 创建一个 `Modal` 弹窗组件

记住：先在 Storybook 中完善组件，再在应用中使用！
