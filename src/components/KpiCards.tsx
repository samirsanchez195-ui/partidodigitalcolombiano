"use client";

import React from "react";
import { DollarSign, Users, Award, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

interface KpiCardsProps {
  totalBudget: number;
  totalProfessionals: number;
  avgValuePerProfessional: number;
  talentPercentage: number;
  operationalPercentage: number;
}

export default function KpiCards({
  totalBudget,
  totalProfessionals,
  avgValuePerProfessional,
  talentPercentage,
  operationalPercentage,
}: KpiCardsProps) {
  const formatCOP = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  const kpis = [
    {
      title: "Presupuesto Total",
      value: formatCOP(totalBudget),
      icon: DollarSign,
      iconColor: "text-emerald-500 bg-emerald-500/10",
      description: "Recursos totales asignados",
      badge: "Mensual",
      badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Total de Profesionales",
      value: `${totalProfessionals} Especialistas`,
      icon: Users,
      iconColor: "text-blue-500 bg-blue-500/10",
      description: "Equipo operativo básico",
      badge: "100% Activo",
      badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Asignación Promedio",
      value: formatCOP(avgValuePerProfessional),
      icon: Award,
      iconColor: "text-indigo-500 bg-indigo-500/10",
      description: "Presupuesto total / profesional",
      badge: "Promedio",
      badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    },
    {
      title: "Distribución Recursos",
      value: `${talentPercentage.toFixed(1)}% Talento`,
      icon: TrendingUp,
      iconColor: "text-teal-500 bg-teal-500/10",
      description: `${operationalPercentage.toFixed(1)}% Gastos Operativos`,
      badge: "Balanceado",
      badgeColor: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    },
  ];

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full print-grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <motion.div key={idx} variants={cardVariants} className="w-full">
            <Card className="overflow-hidden border border-border bg-card/60 backdrop-blur shadow-sm hover:shadow-md transition-shadow relative print-avoid-break">
              {/* Green subtle accent line on top of all cards for positive indicators */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500/70" />
              
              <CardContent className="p-5 flex flex-col justify-between h-full min-h-[125px]">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">
                      {kpi.title}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-1">
                      {kpi.value}
                    </h3>
                  </div>
                  <div className={`p-2 rounded-lg ${kpi.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50 text-xs">
                  <span className="text-muted-foreground font-medium">
                    {kpi.description}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full font-bold uppercase tracking-wide text-[9px] ${kpi.badgeColor} no-print`}>
                    {kpi.badge}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
