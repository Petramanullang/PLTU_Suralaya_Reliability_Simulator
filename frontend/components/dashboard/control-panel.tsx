"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface SliderFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: SliderFieldProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-muted-foreground">
          {label}
        </label>
        <span className="text-xs font-semibold tabular-nums text-primary">
          {value.toLocaleString("id-ID")} {unit}
        </span>
      </div>
      <div className="relative flex items-center h-5">
        <div className="relative h-1 w-full rounded-full bg-accent overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-5"
          aria-label={label}
        />
        <div
          className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-primary bg-background transition-all"
          style={{ left: `${pct}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

// 1. Menambahkan Interface untuk Props yang dikirim dari page.tsx
interface ControlPanelProps {
  onSimulate: (days: number, iterations: number) => void;
  isSimulating: boolean;
}

// 2. Memasukkan props ke dalam komponen
export function ControlPanel({ onSimulate, isSimulating }: ControlPanelProps) {
  const [duration, setDuration] = useState(365);
  const [iterations, setIterations] = useState(1000);

  // 1. MENGAMBIL posisi slider dari Local Storage saat pertama kali halaman dimuat
  useEffect(() => {
    const savedDuration = localStorage.getItem("pltuDuration");
    const savedIterations = localStorage.getItem("pltuIterations");

    if (savedDuration) setDuration(Number(savedDuration));
    if (savedIterations) setIterations(Number(savedIterations));
  }, []);

  // 2. MENYIMPAN posisi slider ke Local Storage setiap kali user menggesernya
  useEffect(() => {
    localStorage.setItem("pltuDuration", duration.toString());
    localStorage.setItem("pltuIterations", iterations.toString());
  }, [duration, iterations]);

  return (
    <section aria-label="Simulation Control Panel">
      <div className="rounded-xl border border-border bg-card px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Parameter Simulasi
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
          <SliderField
            label="Durasi Simulasi (Hari)"
            value={duration}
            min={1}
            max={365}
            step={1}
            unit="hari"
            onChange={setDuration}
          />
          <SliderField
            label="Jumlah Iterasi Monte Carlo"
            value={iterations}
            min={10}
            max={1000}
            step={10}
            unit="iter"
            onChange={setIterations}
          />
          <Button
            // 3. Menghubungkan fungsi dari page.tsx dan mengirim parameter slider
            onClick={() => onSimulate(duration, iterations)}
            // 4. Menonaktifkan tombol ketika status loading bernilai true
            disabled={isSimulating}
            className="w-full rounded-lg py-2 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {isSimulating ? "Memproses..." : "Jalankan Simulasi"}
          </Button>
        </div>
      </div>
    </section>
  );
}
