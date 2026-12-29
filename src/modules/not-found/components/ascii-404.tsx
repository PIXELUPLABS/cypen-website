import type { CSSProperties } from "react";
import type { Art } from "./ascii-404.data";

/**
 * Stretches the art to fill its container, whatever the shape: each character
 * gets an equal share of the width and height. Geist Mono is 0.6em wide.
 */
const fill =
  "[--cell-x:calc(100cqw/var(--columns))] [--cell-y:calc(100cqh/var(--rows))] text-[length:min(calc(var(--cell-x)/0.6),var(--cell-y))] leading-(--cell-y) tracking-[calc(var(--cell-x)-0.6em)]";

type Ascii404Props = { art: Art; className?: string };

export function Ascii404({ art, className = "" }: Ascii404Props) {
  const { columns, lines, bright } = art;

  return (
    <pre
      className={`absolute inset-0 font-mono text-white/30 opacity-35 ${fill} ${className}`}
      style={{ "--columns": columns, "--rows": lines.length } as CSSProperties}
    >
      {lines.map((line, index) => {
        let start = 0;
        return (
          <span key={index}>
            {bright[index]?.map((column) => {
              const before = line.slice(start, column);
              start = column + 1;
              return (
                <span key={column}>
                  {before}
                  <span className="text-white/55">{line[column]}</span>
                </span>
              );
            })}
            {line.slice(start)}
            {"\n"}
          </span>
        );
      })}
    </pre>
  );
}
