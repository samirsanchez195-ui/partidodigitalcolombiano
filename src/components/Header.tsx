"use client";

import React, { useRef } from "react";
import { Sun, Moon, Printer, RotateCcw, Upload, Building2, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  orgName: string;
  setOrgName: (name: string) => void;
  logoUrl: string | null;
  setLogoUrl: (url: string | null) => void;
  onReset: () => void;
}

export default function Header({
  darkMode,
  setDarkMode,
  orgName,
  setOrgName,
  logoUrl,
  setLogoUrl,
  onReset,
}: HeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <header className="w-full border-b border-border bg-card/80 backdrop-blur-md px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 print:border-b-2 print:pb-4 print:mb-6">
      {/* Brand & Organization */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="relative group flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary overflow-hidden print:w-16 print:h-16">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="Logo" className="w-full h-full object-contain p-1" />
          ) : (
            <Building2 className="w-6 h-6 text-primary" />
          )}
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer no-print"
            title="Subir Logo"
          >
            <Upload className="w-4 h-4 text-white" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleLogoUpload}
            accept="image/*"
            className="hidden"
          />
        </div>

        <div className="flex flex-col flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground print:text-slate-500">
              Informe de Consultoría
            </span>
            <Dialog>
              <DialogTrigger className="text-muted-foreground hover:text-primary transition-colors no-print">
                <Edit2 className="w-3 h-3" />
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Configuración de Organización</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="org-name" className="text-right">
                      Organización
                    </Label>
                    <Input
                      id="org-name"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Logo</Label>
                    <div className="col-span-3 flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full"
                      >
                        <Upload className="w-4 h-4 mr-2" /> Subir Imagen
                      </Button>
                      {logoUrl && (
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={() => setLogoUrl(null)}
                        >
                          Eliminar
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <h2 className="text-lg font-bold text-foreground leading-tight tracking-tight print:text-xl">
            {orgName}
          </h2>
        </div>
      </div>

      {/* Title Centered for Print */}
      <div className="hidden print:block text-center flex-1">
        <h1 className="text-xl font-bold text-slate-900">
          DASHBOARD EJECUTIVO: PRESUPUESTO OPERATIVO
        </h1>
        <p className="text-xs text-slate-500 font-medium">
          Distribución de recursos para la operación y ejecución de campañas digitales
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 no-print w-full md:w-auto justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="h-9 hover:bg-destructive/10 hover:text-destructive border-dashed"
          title="Restablecer valores iniciales"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Restablecer
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => setDarkMode(!darkMode)}
          className="h-9 w-9 rounded-md"
          aria-label="Alternar modo oscuro"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>

        <Button
          onClick={triggerPrint}
          className="h-9 bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-sm hover:shadow"
        >
          <Printer className="w-4 h-4 mr-2" />
          Imprimir / PDF
        </Button>
      </div>
    </header>
  );
}
