"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import KpiCards from "@/components/KpiCards";
import BudgetTable, { BudgetRow } from "@/components/BudgetTable";
import BudgetCharts from "@/components/BudgetCharts";
import TeamStructure from "@/components/TeamStructure";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import Footer from "@/components/Footer";

const initialRows: BudgetRow[] = [
  {
    id: "1",
    cargo: "Diseñador Gráfico",
    cantidad: 2,
    valorUnitario: 5000000,
    total: 10000000,
    isOperational: false,
    responsabilidades: [
      "Diseño de piezas para redes sociales.",
      "Adaptación de campañas digitales.",
      "Diseño de material publicitario impreso y digital.",
      "Edición básica de video y motion graphics.",
    ],
  },
  {
    id: "2",
    cargo: "Comunicador Social",
    cantidad: 2,
    valorUnitario: 4500000,
    total: 9000000,
    isOperational: false,
    responsabilidades: [
      "Redacción de contenido.",
      "Cobertura de eventos.",
      "Producción de notas de prensa.",
      "Gestión de comunicaciones institucionales.",
    ],
  },
  {
    id: "3",
    cargo: "Trafficker Digital",
    cantidad: 1,
    valorUnitario: 6000000,
    total: 6000000,
    isOperational: false,
    responsabilidades: [
      "Creación y optimización de campañas Meta Ads.",
      "Segmentación de audiencias.",
      "Seguimiento de conversiones.",
      "Informes de rendimiento.",
    ],
  },
  {
    id: "4",
    cargo: "Community Manager",
    cantidad: 1,
    valorUnitario: 5000000,
    total: 5000000,
    isOperational: false,
    responsabilidades: [
      "Gestión de comunidades digitales.",
      "Atención de mensajes y comentarios.",
      "Moderación de redes sociales.",
      "Seguimiento de reputación digital.",
    ],
  },
  {
    id: "5",
    cargo: "Social Media Manager",
    cantidad: 1,
    valorUnitario: 7000000,
    total: 7000000,
    isOperational: false,
    responsabilidades: [
      "Planeación estratégica.",
      "Supervisión de campañas.",
      "Definición de KPIs.",
      "Presentación de informes ejecutivos.",
    ],
  },
  {
    id: "6",
    cargo: "Gastos Operativos (Adobe, Canva, hosting)",
    cantidad: 0,
    valorUnitario: 0,
    total: 3000000,
    isOperational: true,
    responsabilidades: [
      "Licencias de diseño (Adobe Creative Cloud, Canva Pro).",
      "Herramientas de automatización y programación de publicaciones.",
      "Plataformas de análisis de datos y monitoreo digital.",
      "Servidores, internet, almacenamiento en la nube e imprevistos.",
    ],
  },
];

export default function Home() {
  const [rows, setRows] = useState<BudgetRow[]>(initialRows);
  const [orgName, setOrgName] = useState("COMITÉ CENTRAL DEL PARTIDO");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  // Sync dark mode class with DOM
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Compute metrics dynamically
  const totalBudget = rows.reduce((acc, row) => acc + row.total, 0);
  const totalProfessionals = rows.reduce(
    (acc, row) => acc + (row.isOperational ? 0 : row.cantidad),
    0
  );

  // Average calculation (only professional payroll, or overall divided by specialists)
  const avgValuePerProfessional =
    totalProfessionals > 0
      ? rows
          .filter((row) => !row.isOperational)
          .reduce((acc, row) => acc + row.total, 0) / totalProfessionals
      : 0;

  const totalPayroll = rows
    .filter((row) => !row.isOperational)
    .reduce((acc, row) => acc + row.total, 0);
  const totalOperations = rows
    .filter((row) => row.isOperational)
    .reduce((acc, row) => acc + row.total, 0);

  const talentPercentage = totalBudget > 0 ? (totalPayroll / totalBudget) * 100 : 0;
  const operationalPercentage = totalBudget > 0 ? (totalOperations / totalBudget) * 100 : 0;

  // Prepare chart data format
  const getShortName = (cargo: string) => {
    if (cargo.includes("Diseñador")) return "Diseño";
    if (cargo.includes("Comunicador")) return "Comunicación";
    if (cargo.includes("Trafficker")) return "Pauta Digital";
    if (cargo.includes("Community")) return "Comunidad";
    if (cargo.includes("Social Media")) return "Estrategia";
    return "Operación";
  };

  const chartData = rows.map((row) => {
    return {
      name: getShortName(row.cargo),
      value: row.total,
      percentage: totalBudget > 0 ? (row.total / totalBudget) * 100 : 0,
    };
  });

  const handleRowChange = (id: string, updatedFields: Partial<BudgetRow>) => {
    setRows((prevRows) =>
      prevRows.map((row) => (row.id === id ? { ...row, ...updatedFields } : row))
    );
  };

  const handleReset = () => {
    setRows(initialRows);
    setOrgName("COMITÉ CENTRAL DEL PARTIDO");
    setLogoUrl(null);
  };

  // Determine if state equals initial state
  const isDefault =
    JSON.stringify(rows) === JSON.stringify(initialRows) &&
    orgName === "COMITÉ CENTRAL DEL PARTIDO" &&
    logoUrl === null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
        {/* Decorative ambient blobs for premium feel */}
        <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none -z-10 no-print" />
        <div className="absolute bottom-[10%] left-[-5%] w-[35vw] h-[35vw] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none -z-10 no-print" />

        <div className="w-full flex-1">
          {/* Header */}
          <Header
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            orgName={orgName}
            setOrgName={setOrgName}
            logoUrl={logoUrl}
            setLogoUrl={setLogoUrl}
            onReset={handleReset}
          />

          <main className="max-w-[1280px] mx-auto p-4 sm:p-6 space-y-6 print-container">
            {/* Title Block */}
            <div className="space-y-1.5 border-b border-border/60 pb-4 print:hidden">
              <h1 className="text-xl sm:text-3xl font-black tracking-tight text-foreground leading-tight">
                Dashboard Ejecutivo – Presupuesto Operativo de Campaña Política
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                Distribución estratégica de recursos para la operación, comunicación y estrategia de la campaña
              </p>
            </div>

            {/* KPI Cards */}
            <KpiCards
              totalBudget={totalBudget}
              totalProfessionals={totalProfessionals}
              avgValuePerProfessional={avgValuePerProfessional}
              talentPercentage={talentPercentage}
              operationalPercentage={operationalPercentage}
            />

            {/* Core Data: Table and Visualizations */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full print-grid">
              {/* Left Side: Table */}
              <div className="print-full-width">
                <BudgetTable
                  rows={rows}
                  onRowChange={handleRowChange}
                  totalBudget={totalBudget}
                  totalProfessionals={totalProfessionals}
                />
              </div>

              {/* Right Side: Charts */}
              <div className="print-full-width">
                <BudgetCharts data={chartData} totalBudget={totalBudget} />
              </div>
            </div>

            {/* Roles Descriptions */}
            <div className="print-full-width print-page-break">
              <TeamStructure rows={rows} />
            </div>

            {/* McKinsey style Executive Summary */}
            <div className="print-full-width">
              <ExecutiveSummary
                totalBudget={totalBudget}
                totalProfessionals={totalProfessionals}
                avgValuePerProfessional={avgValuePerProfessional}
                operationalBudget={totalOperations}
                isDefault={isDefault}
              />
            </div>
          </main>
        </div>

        {/* Footer */}
        <Footer />
      </div>
  );
}
