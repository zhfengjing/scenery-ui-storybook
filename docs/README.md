# 项目文档中心

欢迎来到 Scenery UI Storybook 项目文档中心。这里包含了项目的详细说明和使用指南。

## 文档目录

### 1. [应用与 Storybook 关系说明](./APP_AND_STORYBOOK.md)

**适合阅读对象：** 所有开发者，特别是初次接触 Storybook 的开发者

**内容概览：**
- 什么是 Storybook 和应用（App）
- 为什么将它们放在同一个项目中
- 两者如何协作
- 实际开发工作流
- 何时考虑分离
- 最佳实践建议

**关键问题解答：**
- ❓ Storybook 和应用有什么区别？
- ❓ 为什么不分成两个独立的项目？
- ❓ 开发时应该用哪个？
- ❓ 如何在两者之间切换？

### 2. [使用示例](./EXAMPLE_USAGE.md)

**适合阅读对象：** 准备开始编码的开发者

**内容概览：**
- 完整的 UserCard 组件开发示例
- 从零开始在 Storybook 中创建组件
- 如何编写 Stories
- 如何在应用中使用 Storybook 组件
- 完整的代码示例和样式

**你将学到：**
- ✅ 如何创建一个完整的组件（含 TypeScript 类型）
- ✅ 如何编写不同状态的 Stories
- ✅ 如何在应用中集成组件
- ✅ 组件驱动开发的实际工作流

### 3. [项目架构](./ARCHITECTURE.md)

**适合阅读对象：** 想深入了解项目结构的开发者

**内容概览：**
- 整体架构图和技术栈分层
- 数据流向图（Storybook 和 App）
- 详细的文件结构说明
- 组件生命周期
- 构建和部署流程
- 开发者工作流程
- 测试架构
- 性能优化策略
- 项目扩展性考虑

**你将学到：**
- ✅ 项目的整体架构设计
- ✅ 各个部分如何协作
- ✅ 文件和目录的组织逻辑
- ✅ 何时需要拆分项目

### 4. [测试快速入门](./TESTING_QUICKSTART.md) ⭐ 推荐

**适合阅读对象：** 想了解如何测试组件的所有开发者

**内容概览：**
- 5 分钟上手测试
- Story 作为测试的理念
- 何时使用哪种测试
- 实战练习（Counter 组件）
- 常用测试命令
- 常见问题解答

**关键问题解答：**
- ❓ 如何测试 Storybook 中的组件？
- ❓ 还需要写单元测试吗？
- ❓ Story 和单元测试有什么区别？

### 5. [测试完全指南](./TESTING_GUIDE.md)

**适合阅读对象：** 想深入掌握测试的开发者

**内容概览：**
- 测试金字塔详解
- Story 作为测试的详细说明
- 交互测试（play 函数）
- Vitest 单元测试
- Playwright E2E 测试
- 可访问性测试
- 完整的测试策略
- 实战示例（UserCard 组件）
- 测试最佳实践

**你将学到：**
- ✅ 多层次测试策略
- ✅ 如何编写交互测试
- ✅ 单元测试和 E2E 测试
- ✅ 测试覆盖率目标

## 快速导航

### 我想...

#### 快速了解项目
👉 阅读 [主 README](../README.md)

#### 理解为什么这样设计
👉 阅读 [应用与 Storybook 关系说明](./APP_AND_STORYBOOK.md)

#### 查看完整架构和流程
👉 阅读 [项目架构](./ARCHITECTURE.md)

#### 开始写代码
👉 阅读 [使用示例](./EXAMPLE_USAGE.md)

#### 学习如何测试组件
👉 阅读 [测试快速入门](./TESTING_QUICKSTART.md)

#### 深入学习测试策略
👉 阅读 [测试完全指南](./TESTING_GUIDE.md)

#### 开发新组件
1. 启动 Storybook: `npm run storybook`
2. 创建组件文件: `src/stories/YourComponent.tsx`
3. 创建 Story 文件: `src/stories/YourComponent.stories.ts`
4. 在 Storybook 中预览和调试
5. 在应用中使用: `import { YourComponent } from './stories/YourComponent'`

#### 集成到应用
1. 确保组件在 Storybook 中已完善
2. 启动应用: `npm run dev`
3. 在 `src/App.tsx` 中导入组件
4. 使用组件构建页面功能

## 学习路径

### 初学者路径

1. **第一步：理解架构**
   - 阅读 [应用与 Storybook 关系说明](./APP_AND_STORYBOOK.md) 的前半部分
   - 理解 Storybook 和应用的区别

2. **第二步：环境准备**
   - 安装依赖: `npm install`
   - 启动 Storybook: `npm run storybook`
   - 浏览现有组件（Button、Header、Page）

3. **第三步：实践练习**
   - 跟随 [使用示例](./EXAMPLE_USAGE.md) 创建 UserCard 组件
   - 在 Storybook 中查看效果
   - 在应用中集成使用

4. **第四步：独立开发**
   - 尝试创建自己的组件
   - 参考现有组件的代码结构

### 进阶开发者路径

1. **了解项目配置**
   - 查看 `.storybook/main.ts` - Storybook 配置
   - 查看 `vite.config.ts` - Vite 和测试配置
   - 查看 `eslint.config.js` - 代码规范配置

2. **测试和优化**
   - 使用 Vitest 编写组件测试
   - 使用 Playwright 进行浏览器测试
   - 使用 a11y 插件检查无障碍性

3. **团队协作**
   - 构建 Storybook 静态站点: `npm run build-storybook`
   - 部署到 Chromatic 或其他平台
   - 与设计师和产品经理共享组件库

## 常见问题 (FAQ)

### Q: 我应该在 Storybook 还是应用中开发？
**A:** 优先在 Storybook 中开发可复用的 UI 组件，然后在应用中组装使用。具体规则见 [应用与 Storybook 关系说明](./APP_AND_STORYBOOK.md#最佳实践建议)

### Q: 所有组件都要写 Story 吗？
**A:** 可复用的通用组件应该写 Story，业务特定的页面组件可以不写。

### Q: 如何在团队中共享组件？
**A:** 可以构建并部署 Storybook 静态站点，或者考虑将组件库独立成 npm 包。

### Q: 测试应该写在哪里？
**A:** 组件单元测试可以使用 Storybook + Vitest，应用集成测试使用 Playwright。

## 贡献文档

如果你发现文档有误或需要补充，欢迎提交 PR 或 Issue。

## 技术支持

遇到问题时的查找顺序：
1. 查看本文档中心的相关文档
2. 查看 [主 README](../README.md)
3. 查阅官方文档链接
4. 提交 Issue

---

**文档更新日期：** 2025-12-28
**项目版本：** 0.0.0
