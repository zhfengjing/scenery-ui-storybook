import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button 组件', () => {
  describe('渲染', () => {
    it('应该渲染按钮文本', () => {
      render(<Button label="点击我" />);
      expect(screen.getByRole('button')).toHaveTextContent('点击我');
    });

    it('应该渲染主要样式按钮', () => {
      render(<Button label="主要按钮" primary />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('storybook-button--primary');
    });

    it('应该渲染次要样式按钮', () => {
      render(<Button label="次要按钮" primary={false} />);
      const button = screen.getByRole('button');
      expect(button).not.toHaveClass('storybook-button--primary');
      expect(button).toHaveClass('storybook-button--secondary');
    });
  });

  describe('尺寸', () => {
    it('应该渲染小尺寸按钮', () => {
      render(<Button label="小按钮" size="small" />);
      expect(screen.getByRole('button')).toHaveClass('storybook-button--small');
    });

    it('应该渲染中等尺寸按钮（默认）', () => {
      render(<Button label="中等按钮" size="medium" />);
      expect(screen.getByRole('button')).toHaveClass('storybook-button--medium');
    });

    it('应该渲染大尺寸按钮', () => {
      render(<Button label="大按钮" size="large" />);
      expect(screen.getByRole('button')).toHaveClass('storybook-button--large');
    });
  });

  describe('交互', () => {
    it('点击时应该调用 onClick 回调', async () => {
      const handleClick = vi.fn();
      render(<Button label="可点击" onClick={handleClick} />);

      await userEvent.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('多次点击应该多次调用 onClick', async () => {
      const handleClick = vi.fn();
      render(<Button label="可点击" onClick={handleClick} />);

      const button = screen.getByRole('button');
      await userEvent.click(button);
      await userEvent.click(button);
      await userEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('样式', () => {
    it('应该应用自定义背景色', () => {
      render(<Button label="彩色按钮" backgroundColor="#ff0000" />);
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ backgroundColor: '#ff0000' });
    });

    it('应该组合多个 CSS 类', () => {
      render(<Button label="大主要按钮" primary size="large" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('storybook-button');
      expect(button).toHaveClass('storybook-button--large');
      expect(button).toHaveClass('storybook-button--primary');
    });
  });

  describe('可访问性', () => {
    it('应该有正确的 role 属性', () => {
      render(<Button label="按钮" />);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('应该是键盘可访问的', async () => {
      const handleClick = vi.fn();
      render(<Button label="键盘按钮" onClick={handleClick} />);

      const button = screen.getByRole('button');
      button.focus();
      expect(button).toHaveFocus();

      // 模拟按下 Enter 键
      await userEvent.keyboard('{Enter}');
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe('边界情况', () => {
    it('应该处理空标签', () => {
      render(<Button label="" />);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent('');
    });

    it('应该处理很长的标签', () => {
      const longLabel = 'This is a very very very long button label that might overflow';
      render(<Button label={longLabel} />);
      expect(screen.getByRole('button')).toHaveTextContent(longLabel);
    });

    it('应该处理未提供 onClick 的情况', () => {
      render(<Button label="无回调" />);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      // 不应该抛出错误
    });
  });
});
