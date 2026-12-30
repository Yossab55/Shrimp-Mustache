import React from 'react';
import katex from 'katex';

interface RichTextProps {
  text: string;
  className?: string;
}

type Token =
  | { kind: 'text'; value: string }
  | { kind: 'math'; value: string }
  | { kind: 'code'; value: string }
  | { kind: 'bold'; value: string };

/**
 * Parses inline $...$ KaTeX math, `code`, and **bold** spans safely without dangerouslySetInnerHTML
 * on plain prose (only KaTeX's sanitized HTML string is injected for math nodes).
 */
function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(\$[^$\n]+?\$|`[^`\n]+?`|\*\*[^*\n]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$') && raw.endsWith('$')) {
      tokens.push({ kind: 'math', value: raw.slice(1, -1) });
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ kind: 'code', value: raw.slice(1, -1) });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ kind: 'bold', value: raw.slice(2, -2) });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return tokens;
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const tokens = tokenize(text);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.kind === 'text') {
          return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
        }
        if (tok.kind === 'bold') {
          return (
            <strong key={idx} className="font-bold text-shrimp-ink">
              {tok.value}
            </strong>
          );
        }
        if (tok.kind === 'code') {
          return (
            <code
              key={idx}
              dir="ltr"
              className="ltr-isolate mx-0.5 inline-block rounded-md border border-shrimp-border bg-shrimp-callout px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-shrimp-primary"
            >
              {tok.value}
            </code>
          );
        }
        // Inline KaTeX math (always LTR)
        const html = katex.renderToString(tok.value, {
          displayMode: false,
          throwOnError: false,
          strict: false,
        });
        return (
          <span
            key={idx}
            dir="ltr"
            className="ltr-isolate mx-0.5 inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};
