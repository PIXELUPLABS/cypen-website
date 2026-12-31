import type { LegalTable as LegalTableContent } from "../legal.types";
import { RichText } from "./rich-text";

type LegalTableProps = { table: LegalTableContent };

/** The roles keep it a table for screen readers when rows turn into cards. */
export function LegalTable({ table }: LegalTableProps) {
  const { columns, rows, isWide = false } = table;

  return (
    <table
      role="table"
      className={`w-full border-collapse border border-white/10 text-left text-sm leading-5 text-white/60 ${isWide ? "max-md:block" : ""}`}
    >
      <thead role="rowgroup" className={isWide ? "max-md:sr-only" : undefined}>
        <tr role="row" className="bg-white/5">
          {columns.map((column) => (
            <th
              key={column}
              role="columnheader"
              scope="col"
              className="border-b border-white/10 px-3 py-3 align-bottom font-medium text-white/85 max-sm:px-2 lg:px-4"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className={isWide ? "max-md:block" : undefined}>
        {rows.map((row, rowIndex) => (
          <tr
            key={rowIndex}
            role="row"
            className={`border-b border-white/10 last:border-b-0 ${isWide ? "max-md:flex max-md:flex-col max-md:gap-3 max-md:p-4" : ""}`}
          >
            {row.map((cell, index) => (
              <td
                key={columns[index]}
                role="cell"
                className={`align-top first:text-white/85 md:last:whitespace-nowrap ${isWide ? "md:px-3 md:py-3 lg:px-4" : "px-3 py-3 max-sm:px-2 lg:px-4"}`}
              >
                {isWide && (
                  <span
                    aria-hidden="true"
                    className="mb-0.5 block text-xs leading-4 text-white/50 md:hidden"
                  >
                    {columns[index]}
                  </span>
                )}
                <RichText>{cell}</RichText>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
