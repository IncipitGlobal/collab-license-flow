import React from 'react';

/**
 * Safely renders a tiny subset of inline markdown used by AI narratives:
 *   - **bold**
 *   - *italic* or _italic_
 *   - `code`
 *
 * NEVER uses dangerouslySetInnerHTML. All segments are plain React text nodes,
 * so any HTML/script in the input is rendered as literal characters.
 *
 * Edge cases handled:
 *   - null / undefined / non-string input -> empty fragment
 *   - unmatched markers -> rendered as plain text
 *   - nested markers -> outermost wins, inner markers stay literal (predictable)
 *   - very long input -> truncated at MAX_LEN to keep DOM sane
 */

const MAX_LEN = 4000;

type Token =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'code'; value: string };

const PATTERN = /(\*\*([^*\n]+)\*\*)|(`([^`\n]+)`)|(\*([^*\n]+)\*)|(_([^_\n]+)_)/g;

export function tokenizeInline(input: string): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  PATTERN.lastIndex = 0;
  while ((match = PATTERN.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[2] !== undefined) tokens.push({ type: 'bold', value: match[2] });
    else if (match[4] !== undefined) tokens.push({ type: 'code', value: match[4] });
    else if (match[6] !== undefined) tokens.push({ type: 'italic', value: match[6] });
    else if (match[8] !== undefined) tokens.push({ type: 'italic', value: match[8] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }
  return tokens;
}

export const SafeInlineMarkdown: React.FC<{ children: unknown; className?: string }> = ({ children, className }) => {
  if (typeof children !== 'string' || children.length === 0) {
    return <span className={className} />;
  }
  const safe = children.length > MAX_LEN ? children.slice(0, MAX_LEN) + '…' : children;
  const tokens = tokenizeInline(safe);
  return (
    <span className={className}>
      {tokens.map((t, i) => {
        switch (t.type) {
          case 'bold':
            return <strong key={i} className="text-foreground font-semibold">{t.value}</strong>;
          case 'italic':
            return <em key={i}>{t.value}</em>;
          case 'code':
            return <code key={i} className="px-1 py-0.5 rounded bg-muted text-foreground text-[0.85em]">{t.value}</code>;
          default:
            return <React.Fragment key={i}>{t.value}</React.Fragment>;
        }
      })}
    </span>
  );
};