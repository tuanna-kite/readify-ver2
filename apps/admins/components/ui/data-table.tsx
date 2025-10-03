"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-hidden">
      <Table>
        <TableHeader className="bg-[#F9FAFB]">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow
              key={headerGroup.id}
              className="border-b-0 border-gray-200"
            >
              {headerGroup.headers.map((header) => {
                const meta = (header.column.columnDef.meta as {
                  headerClassName?: string;
                  cellClassName?: string;
                }) || {};
                return (
                  <TableHead
                    key={header.id}
                    className={cn(
                      "px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider",
                      meta.headerClassName ?? "text-left",
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="pt-10">
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row, index) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className={cn(
                  "border-b-0 border-gray-100 hover:bg-gray-50 rounded-xl",
                  index % 2 === 0 ? "bg-[#F9FAFB]" : "bg-white",
                )}
              >
                {row.getVisibleCells().map((cell) => {
                  const meta = (cell.column.columnDef.meta as {
                    headerClassName?: string;
                    cellClassName?: string;
                  }) || {};
                  return (
                    <TableCell key={cell.id} className={cn("px-3 py-3", meta.cellClassName)}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-gray-500"
              >
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
