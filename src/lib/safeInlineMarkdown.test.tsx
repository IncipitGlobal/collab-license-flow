import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { SafeInlineMarkdown, tokenizeInline } from './safeInlineMarkdown';

describe('tokenizeInline', () => {
  it('returns plain text for input without markers', () => {
    expect(tokenizeInline('hello world')).toEqual([{ type: 'text', value: 'hello world' }]);
  });
  it('parses bold', () => {
    expect(tokenizeInline('a **b** c')).toEqual([
      { type: 'text', value: 'a ' },
      { type: 'bold', value: 'b' },
      { type: 'text', value: ' c' },
    ]);
  });
  it('parses italic with * and _', () => {
    expect(tokenizeInline('*a* and _b_')).toEqual([
      { type: 'italic', value: 'a' },
      { type: 'text', value: ' and ' },
      { type: 'italic', value: 'b' },
    ]);
  });
  it('parses inline code', () => {
    expect(tokenizeInline('use `npm` now')).toEqual([
      { type: 'text', value: 'use ' },
      { type: 'code', value: 'npm' },
      { type: 'text', value: ' now' },
    ]);
  });
  it('keeps unmatched markers as plain text', () => {
    expect(tokenizeInline('a **b c')).toEqual([{ type: 'text', value: 'a **b c' }]);
  });
  it('handles empty string', () => {
    expect(tokenizeInline('')).toEqual([]);
  });
});

describe('SafeInlineMarkdown', () => {
  it('renders nothing for non-string input', () => {
    const { container } = render(<SafeInlineMarkdown>{null as any}</SafeInlineMarkdown>);
    expect(container.textContent).toBe('');
  });
  it('renders bold as <strong>', () => {
    const { container } = render(<SafeInlineMarkdown>{'Hello **world**'}</SafeInlineMarkdown>);
    const strong = container.querySelector('strong');
    expect(strong).not.toBeNull();
    expect(strong?.textContent).toBe('world');
  });
  it('escapes HTML/script — never injects markup', () => {
    const malicious = '<script>alert(1)</script><img src=x onerror="alert(2)">';
    const { container } = render(<SafeInlineMarkdown>{malicious}</SafeInlineMarkdown>);
    // No script or img element should be created
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
    // The full malicious string is rendered as literal text
    expect(container.textContent).toBe(malicious);
  });
  it('escapes HTML inside bold markers', () => {
    const { container } = render(<SafeInlineMarkdown>{'**<b>x</b>**'}</SafeInlineMarkdown>);
    expect(container.querySelector('b')).toBeNull();
    expect(container.querySelector('strong')?.textContent).toBe('<b>x</b>');
  });
  it('truncates very long input', () => {
    const long = 'a'.repeat(5000);
    const { container } = render(<SafeInlineMarkdown>{long}</SafeInlineMarkdown>);
    expect(container.textContent?.endsWith('…')).toBe(true);
    expect((container.textContent || '').length).toBeLessThanOrEqual(4001);
  });
  it('handles empty string', () => {
    const { container } = render(<SafeInlineMarkdown>{''}</SafeInlineMarkdown>);
    expect(container.textContent).toBe('');
  });
});