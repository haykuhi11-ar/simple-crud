import type { ReactNode } from "react";

export interface Column<T> {
    key: string;
    header: string;
    render: (row: T) => ReactNode;
    align?: "left" | "right";
}

interface TableProps<T> {
    columns: Column<T>[];
    rows: T[];
    getRowKey: (row: T) => string | number;
    emptyText?: string;
}

function alignClass(align?: "left" | "right") {
    return align === "right" ? "text-right" : "text-left";
}

export function Table<T>({ columns, rows, getRowKey, emptyText = "No data" }: TableProps<T>) {
    const isEmpty = rows.length === 0;

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead>
                    <tr className="bg-slate-100 text-slate-600">
                        {columns.map((col) => (
                            <th key={col.key} className={`px-4 py-3 font-semibold ${alignClass(col.align)}`}>
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {isEmpty && (
                        <tr>
                            <td colSpan={columns.length} className="px-4 py-10 text-center text-slate-500">
                                {emptyText}
                            </td>
                        </tr>
                    )}

                    {rows.map((row) => (
                        <tr key={getRowKey(row)} className="border-t border-slate-200">
                            {columns.map((col) => (
                                <td key={col.key} className={`px-4 py-3 text-slate-700 ${alignClass(col.align)}`}>
                                    {col.render(row)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}