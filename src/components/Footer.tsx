"use client";

import React, { useEffect, useState } from "react";
import { Lock, Calendar } from "lucide-react";

export default function Footer() {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const dateOptions: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    setCurrentDate(new Date().toLocaleDateString("es-CO", dateOptions));
  }, []);

  return (
    <footer className="w-full mt-8 border-t border-border/80 bg-card/40 backdrop-blur-sm px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground print:border-t-2 print:mt-12 print:pt-4">
      <div className="flex items-center gap-1.5 font-medium">
        <Lock className="w-3.5 h-3.5 text-primary/60" />
        <span>DOCUMENTO CONFIDENCIAL • PROPUESTA OPERATIVA</span>
      </div>

      <div className="flex items-center gap-4 font-semibold">
        <span className="no-print">REF: BIO-2026-MKTG</span>
        <div className="flex items-center gap-1 text-[11px]">
          <Calendar className="w-3.5 h-3.5" />
          <span>Generado: {currentDate || "19 de junio de 2026"}</span>
        </div>
      </div>
    </footer>
  );
}
