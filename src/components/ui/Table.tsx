import React from "react";

type Col<T> = { key: keyof T | string; header: string; render?: (row: T) => React.ReactNode };

export default function Table<T extends { id: string }>({
  columns,
  rows,
  grid
}: {
  columns: Col<T>[];
  rows: T[];
  grid?: string; // CSS grid-template-columns
}) {
  const tpl = grid ?? `repeat(${columns.length}, minmax(0, 1fr))`;
  return (
    <div className="table">
      <div className="tableRow head" style={{ gridTemplateColumns: tpl }}>
        {columns.map((c) => (
          <div key={String(c.key)} className="cell">{c.header}</div>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.id} className="tableRow" style={{ gridTemplateColumns: tpl }}>
          {columns.map((c) => (
            <div key={String(c.key)} className="cell">
              {c.render ? c.render(r) : String((r as any)[c.key])}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
