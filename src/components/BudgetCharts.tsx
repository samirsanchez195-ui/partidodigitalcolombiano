"use client";

import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, PieChartIcon } from "lucide-react";

interface ChartData {
  name: string;
  value: number;
  percentage: number;
}

interface BudgetChartsProps {
  data: ChartData[];
  totalBudget: number;
}

export default function BudgetCharts({ data, totalBudget }: BudgetChartsProps) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Political campaign color palette (Orange & Purple focus)
  const COLORS = [
    "#f97316", // Orange 500
    "#a855f7", // Purple 500
    "#fb923c", // Orange 400
    "#c084fc", // Purple 400
    "#ea580c", // Orange 600
    "#9333ea", // Purple 600
  ];

  if (!mounted) {
    return (
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 h-[350px]">
        <Card className="h-full bg-card/60 border border-border animate-pulse" />
        <Card className="h-full bg-card/60 border border-border animate-pulse" />
      </div>
    );
  }

  // Custom tooltips for Recharts
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-popover border border-border p-3 rounded-lg shadow-lg text-xs font-medium">
          <p className="font-bold text-foreground mb-1">{data.name}</p>
          <p className="text-orange-500 dark:text-orange-400">
            Inversión: <span className="font-bold">{formatCOP(data.value)}</span>
          </p>
          <p className="text-muted-foreground mt-0.5">
            Participación: <span className="font-bold text-foreground">{data.percentage.toFixed(2)}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full print-grid">
      {/* Bar Chart Card */}
      <Card className="border border-border bg-card/60 backdrop-blur shadow-sm hover:shadow-md transition-shadow print-avoid-break">
        <CardHeader className="p-4 pb-0">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            <CardTitle className="text-sm font-bold text-foreground">
              Inversión por Área Operativa
            </CardTitle>
          </div>
          <CardDescription className="text-xs">
            Presupuesto absoluto asignado a cada componente del equipo (COP)
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-4 flex justify-center items-center">
          <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 10, left: 15, bottom: 5 }}
              >
                <XAxis
                  dataKey="name"
                  stroke="currentColor"
                  fontSize={10}
                  className="text-muted-foreground"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="currentColor"
                  fontSize={10}
                  className="text-muted-foreground"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${(v / 1e6).toFixed(1)}M`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.03)" }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={45}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Donut Chart Card */}
      <Card className="border border-border bg-card/60 backdrop-blur shadow-sm hover:shadow-md transition-shadow print-avoid-break">
        <CardHeader className="p-4 pb-0">
          <div className="flex items-center gap-2">
            <PieChartIcon className="w-4 h-4 text-primary" />
            <CardTitle className="text-sm font-bold text-foreground">
              Distribución Porcentual del Recurso
            </CardTitle>
          </div>
          <CardDescription className="text-xs">
            Participación relativa (%) de cada rubro en el presupuesto general
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-[50%] h-[200px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius="70%"
                  outerRadius="90%"
                  paddingAngle={3}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center metric inside donut */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-2 text-center" translate="no">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">Total</span>
              <span className="text-xs sm:text-sm font-black text-foreground leading-tight">
                ${(totalBudget / 1e6).toFixed(1)}M COP
              </span>
            </div>
          </div>

          {/* Custom legends for print and better alignment */}
          <div className="w-full sm:w-[50%] space-y-1.5 self-center">
            {data.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs print-avoid-break">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <span className="font-medium text-foreground truncate max-w-[100px] xs:max-w-[140px] sm:max-w-[140px] md:max-w-[160px]" title={item.name} translate="no">
                    {item.name}
                  </span>
                </div>
                <span className="font-bold text-muted-foreground whitespace-nowrap ml-2">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
