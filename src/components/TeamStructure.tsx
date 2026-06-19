"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Palette,
  MessageSquare,
  Megaphone,
  Share2,
  TrendingUp,
  Settings,
  User,
  Users,
  CheckCircle2,
} from "lucide-react";
import { BudgetRow } from "./BudgetTable";

interface TeamStructureProps {
  rows: BudgetRow[];
}

export default function TeamStructure({ rows }: TeamStructureProps) {
  const formatCOP = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  const getRoleIcon = (cargo: string) => {
    const name = cargo.toLowerCase();
    if (name.includes("diseñador")) return Palette;
    if (name.includes("comunicador")) return MessageSquare;
    if (name.includes("trafficker")) return Megaphone;
    if (name.includes("community")) return Share2;
    if (name.includes("social")) return TrendingUp;
    return Settings;
  };

  return (
    <div className="space-y-4 w-full">
      <div>
        <h3 className="font-bold text-base text-foreground">
          Estructura del Equipo y Roles Estratégicos
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Alcance de funciones y responsabilidades clave para cada perfil en la operación
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full print-grid">
        {rows.map((row) => {
          const Icon = getRoleIcon(row.cargo);
          return (
            <Card
              key={row.id}
              className="border border-border bg-card/65 backdrop-blur shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex flex-col justify-between print-avoid-break"
            >
              <div>
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <CardTitle className="text-sm font-bold text-foreground">
                          {row.cargo}
                        </CardTitle>
                        <CardDescription className="text-[10px] mt-0.5 font-medium text-muted-foreground">
                          {row.isOperational ? "Rubro Técnico" : "Personal de Operación"}
                        </CardDescription>
                      </div>
                    </div>
                    
                    {/* Badge */}
                    <div className="text-right">
                      {!row.isOperational && (
                        <div className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Users className="w-2.5 h-2.5" />
                          <span>{row.cantidad}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-4 pt-2">
                  <ul className="space-y-2">
                    {row.responsabilidades.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              {/* Bottom Financial Footer in Card */}
              <div className="px-4 py-3 bg-muted/20 border-t border-border/40 flex items-center justify-between text-xs rounded-b-xl">
                <span className="text-muted-foreground font-medium">Asignación:</span>
                <div className="text-right font-bold text-foreground">
                  {row.isOperational ? (
                    <span>{formatCOP(row.total)}</span>
                  ) : (
                    <div className="flex flex-col items-end">
                      <span className="text-primary">{formatCOP(row.total)}</span>
                      <span className="text-[9px] text-muted-foreground font-normal">
                        ({formatCOP(row.valorUnitario)} c/u)
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
