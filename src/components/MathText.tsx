'use client';
import katex from 'katex';

interface Props {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Renders text that may contain LaTeX math:
 *   $$...$$  → block/display math (centred, larger)
 *   $...$    → inline math
 *   plain text → rendered as-is
 */
export default function MathText({ text, className, style }: Props) {
  // Split on $$...$$ first (block), then $...$ (inline)
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);

  return (
    <span className={className} style={style}>
      {parts.map((part, i) => {
        // Block math: $$...$$
        if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
          const math = part.slice(2, -2).trim();
          try {
            const html = katex.renderToString(math, {
              throwOnError: false,
              displayMode: true,
              output: 'html',
            });
            return (
              <span
                key={i}
                style={{ display: 'block', margin: '0.8rem 0', overflowX: 'auto' }}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <span key={i}>{part}</span>;
          }
        }

        // Inline math: $...$
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const math = part.slice(1, -1).trim();
          try {
            const html = katex.renderToString(math, {
              throwOnError: false,
              displayMode: false,
              output: 'html',
            });
            return (
              <span
                key={i}
                dangerouslySetInnerHTML={{ __html: html }}
                style={{ verticalAlign: 'middle' }}
              />
            );
          } catch {
            return <span key={i}>{part}</span>;
          }
        }

        // Plain text
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
