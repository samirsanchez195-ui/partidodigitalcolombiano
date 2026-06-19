"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, FileText, CheckCircle2, ShieldAlert } from "lucide-react";

interface ExecutiveSummaryProps {
  totalBudget: number;
  totalProfessionals: number;
  avgValuePerProfessional: number;
  operationalBudget: number;
  isDefault: boolean;
}

export default function ExecutiveSummary({
  totalBudget,
  totalProfessionals,
  avgValuePerProfessional,
  operationalBudget,
  isDefault,
}: ExecutiveSummaryProps) {
  const formatCOP = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  const getDynamicText = () => {
    if (isDefault) {
      return (
        <span>
          El presupuesto operativo de <strong>$40.000.000 COP</strong> se distribuye de forma equitativa entre
          los siete profesionales que conforman el equipo de marketing digital. Cada integrante recibe una asignación
          de <strong>$5.714.286 COP</strong> (promedio general), garantizando una estructura balanceada para la
          producción de contenido, gestión de comunidades, comunicación estratégica, publicidad digital y dirección de
          redes sociales. Esta distribución fortalece la eficiencia operativa y la ejecución de acciones orientadas al
          posicionamiento de marca, generación de leads y crecimiento digital.
        </span>
      );
    }

    return (
      <span>
        El presupuesto operativo de <strong>{formatCOP(totalBudget)} COP</strong> se distribuye de forma dinámica entre
        los <strong>{totalProfessionals} profesionales</strong> que conforman el equipo de marketing digital, asignando
        un valor promedio de <strong>{formatCOP(avgValuePerProfessional)} COP</strong> por especialista y un total de{" "}
        <strong>{formatCOP(operationalBudget)} COP</strong> para el sostenimiento técnico y herramientas operativas.
        Esta distribución flexible se ajusta a las demandas operacionales del proyecto, optimizando la asignación de
        capital para maximizar el posicionamiento de marca, la conversión de pauta digital y la eficiencia global en la
        ejecución estratégica.
      </span>
    );
  };

  return (
    <Card className="border border-border bg-card/65 backdrop-blur shadow-sm relative overflow-hidden print-avoid-break">
      {/* Decorative vertical line */}
      <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-primary" />

      <CardContent className="p-4 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-primary/10 text-primary hidden sm:block mt-1">
            <FileText className="w-5 h-5" />
          </div>

          <div className="space-y-4 flex-1">
            <div>
              <h3 className="font-bold text-base text-foreground flex items-center gap-2">
                Resumen Ejecutivo
                <span className="px-2 py-0.5 text-[9px] font-bold bg-primary/10 text-primary rounded-full no-print">
                  Memo Oficial
                </span>
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Declaración institucional de viabilidad financiera del proyecto
              </p>
            </div>

            <div className="relative">
              <Quote className="absolute -top-3 -left-3 w-8 h-8 text-primary/5 -z-10" />
              <p className="text-sm leading-relaxed text-foreground/90 text-justify italic font-medium">
                {getDynamicText()}
              </p>
            </div>

            {/* Signature Area */}
            <div className="pt-4 mt-4 sm:pt-6 sm:mt-6 border-t border-border/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  Elaborado por:
                </span>
                <p className="font-bold text-foreground">Consultoría BI & Marketing Digital Senior</p>
                <p className="text-muted-foreground">Estructura Operativa y Control de Gestión</p>
              </div>

              <div className="space-y-0.5 self-end sm:self-center text-left sm:text-right">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  Clasificación del Documento:
                </span>
                <p className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 justify-end">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Listo para Presentar (Aprobado)
                </p>
                <p className="text-muted-foreground text-[10px]">Confidencial Corporativo</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
