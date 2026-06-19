"use client";

import React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Info } from "lucide-react";

export interface BudgetRow {
  id: string;
  cargo: string;
  cantidad: number;
  valorUnitario: number;
  total: number;
  isOperational: boolean;
  responsabilidades: string[];
}

interface BudgetTableProps {
  rows: BudgetRow[];
  onRowChange: (id: string, updatedFields: Partial<BudgetRow>) => void;
  totalBudget: number;
  totalProfessionals: number;
}

export default function BudgetTable({
  rows,
  onRowChange,
  totalBudget,
  totalProfessionals,
}: BudgetTableProps) {
  const formatCOP = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleQtyChange = (row: BudgetRow, change: number) => {
    const newQty = Math.max(0, row.cantidad + change);
    const newTotal = newQty * row.valorUnitario;
    onRowChange(row.id, { cantidad: newQty, total: newTotal });
  };

  const handleValChange = (id: string, val: string) => {
    const numericVal = parseInt(val.replace(/\D/g, "")) || 0;
    const row = rows.find((r) => r.id === id);
    if (row) {
      if (row.isOperational) {
        onRowChange(id, { total: numericVal });
      } else {
        const newTotal = row.cantidad * numericVal;
        onRowChange(id, { valorUnitario: numericVal, total: newTotal });
      }
    }
  };

  return (
    <div className="w-full border border-border rounded-xl bg-card/60 backdrop-blur shadow-sm overflow-hidden print-avoid-break">
      <div className="p-4 border-b border-border/80 flex items-center justify-between bg-card/40">
        <div>
          <h3 className="font-bold text-base text-foreground flex items-center gap-2">
            Distribución Presupuestaria Detallada
            <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full no-print">
              Valores Editables
            </span>
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Presupuesto operativo mensual del equipo y herramientas
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-[35%] font-semibold text-foreground text-[10px] sm:text-xs uppercase tracking-wider">
                Cargo / Rubro
              </TableHead>
              <TableHead className="w-[20%] text-center font-semibold text-foreground text-[10px] sm:text-xs uppercase tracking-wider">
                Cantidad
              </TableHead>
              <TableHead className="w-[22%] text-right font-semibold text-foreground text-[10px] sm:text-xs uppercase tracking-wider">
                Valor Unitario
              </TableHead>
              <TableHead className="w-[23%] text-right font-semibold text-foreground text-[10px] sm:text-xs uppercase tracking-wider">
                Total Mensual
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                className="hover:bg-muted/10 transition-colors group align-middle print:h-12"
              >
                {/* Cargo */}
                <TableCell className="font-semibold text-xs sm:text-sm text-foreground py-2 sm:py-3">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span>{row.cargo}</span>
                    {row.isOperational && (
                      <span className="no-print text-[9px] sm:text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 px-1 sm:px-1.5 py-0.5 rounded">
                        Herramientas
                      </span>
                    )}
                  </div>
                </TableCell>

                {/* Cantidad */}
                <TableCell className="text-center py-2">
                  {row.isOperational ? (
                    <span className="text-muted-foreground font-medium text-sm">—</span>
                  ) : (
                    <div className="inline-flex items-center justify-center gap-1 sm:gap-1.5 no-print">
                      <button
                        onClick={() => handleQtyChange(row, -1)}
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded border border-border bg-card flex items-center justify-center hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        title="Restar profesional"
                      >
                        <Minus className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                      </button>
                      <span className="w-6 sm:w-8 text-center font-bold text-xs sm:text-sm text-foreground">
                        {row.cantidad}
                      </span>
                      <button
                        onClick={() => handleQtyChange(row, 1)}
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded border border-border bg-card flex items-center justify-center hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        title="Sumar profesional"
                      >
                        <Plus className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                      </button>
                    </div>
                  )}
                  {/* Print only value */}
                  <span className="hidden print:inline font-bold text-sm text-foreground">
                    {row.isOperational ? "—" : row.cantidad}
                  </span>
                </TableCell>

                {/* Valor Unitario */}
                <TableCell className="text-right py-2">
                  {row.isOperational ? (
                    <span className="text-muted-foreground font-medium text-sm">—</span>
                  ) : (
                    <div className="inline-flex items-center justify-end relative w-full max-w-[85px] sm:max-w-[130px] no-print">
                      <span className="absolute left-1.5 sm:left-2.5 text-[10px] sm:text-xs text-muted-foreground font-semibold">
                        $
                      </span>
                      <Input
                        type="text"
                        value={row.valorUnitario.toLocaleString("es-CO")}
                        onChange={(e) => handleValChange(row.id, e.target.value)}
                        className="h-7 sm:h-8 pl-4 sm:pl-6 pr-1 sm:pr-3 text-right font-semibold text-xs sm:text-sm border-border/80 focus:border-primary focus:ring-1 focus:ring-primary w-full bg-card"
                      />
                    </div>
                  )}
                  {/* Print only value */}
                  <span className="hidden print:inline font-semibold text-sm text-foreground">
                    {row.isOperational ? "—" : formatCOP(row.valorUnitario)}
                  </span>
                </TableCell>

                {/* Total */}
                <TableCell className="text-right py-2">
                  {row.isOperational ? (
                    <div className="inline-flex items-center justify-end relative w-full max-w-[85px] sm:max-w-[130px] no-print">
                      <span className="absolute left-1.5 sm:left-2.5 text-[10px] sm:text-xs text-muted-foreground font-semibold">
                        $
                      </span>
                      <Input
                        type="text"
                        value={row.total.toLocaleString("es-CO")}
                        onChange={(e) => handleValChange(row.id, e.target.value)}
                        className="h-7 sm:h-8 pl-4 sm:pl-6 pr-1 sm:pr-3 text-right font-semibold text-xs sm:text-sm border-border/80 focus:border-primary focus:ring-1 focus:ring-primary w-full bg-card"
                      />
                    </div>
                  ) : (
                    <span className="font-bold text-sm text-foreground pr-2">
                      {formatCOP(row.total)}
                    </span>
                  )}
                  {/* Print only value */}
                  <span className="hidden print:inline font-bold text-sm text-foreground">
                    {formatCOP(row.total)}
                  </span>
                </TableCell>
              </TableRow>
            ))}

            {/* Total Row */}
            <TableRow className="bg-primary/5 hover:bg-primary/5 font-bold border-t-2 border-primary/20 align-middle print:h-12">
              <TableCell className="text-xs sm:text-sm text-primary py-3 sm:py-4">TOTAL GENERAL</TableCell>
              <TableCell className="text-center text-xs sm:text-sm text-foreground py-3 sm:py-4">
                {totalProfessionals} personas
              </TableCell>
              <TableCell className="text-right text-muted-foreground text-[10px] sm:text-xs font-semibold py-3 sm:py-4">
                Presupuesto
              </TableCell>
              <TableCell className="text-right text-sm sm:text-base text-emerald-600 dark:text-emerald-400 py-3 sm:py-4 pr-2 font-black">
                {formatCOP(totalBudget)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
