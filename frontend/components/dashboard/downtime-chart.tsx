"use client";

import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SimView } from "@/components/dashboard/sidebar";
import { Loader2 } from "lucide-react";

interface DowntimeChartProps {
  view: SimView;
  data?: { name: string; downtime: number }[];
  isLoading?: boolean;
}

const colors = [
  "oklch(0.6 0.15 250)",
  "oklch(0.65 0.14 240)",
  "oklch(0.7 0.12 230)",
  "oklch(0.75 0.1 220)",
  "oklch(0.8 0.08 210)",
  "oklch(0.85 0.06 200)",
  "oklch(0.9 0.04 190)",
];

export function DowntimeChart({ view, data, isLoading }: DowntimeChartProps) {
  // Urutkan data dari yang paling tinggi downtime-nya
  const sortedData = data
    ? [...data].sort((a, b) => b.downtime - a.downtime)
    : [];

  return (
    <section className="flex h-full flex-col rounded-xl border border-border bg-card p-5">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-foreground">
          {view === "mikro"
            ? "Downtime per Komponen"
            : "Downtime per Unit Pembangkit"}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Akumulasi jam — periode simulasi
        </p>
      </div>

      <div className="flex-1 min-h-[220px] relative">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : sortedData.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
            Tekan "Jalankan Simulasi" untuk melihat data.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sortedData}
              layout="vertical"
              margin={{ top: 4, right: 12, left: 0, bottom: 4 }}
            >
              <XAxis
                type="number"
                tick={{ fill: "oklch(0.55 0.02 240)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}h`}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tick={{ fill: "oklch(0.55 0.02 240)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "oklch(0.22 0.018 254 / 60%)" }}
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #1e293b",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="downtime" radius={[0, 6, 6, 0]}>
                {sortedData.map((_, i) => (
                  <Cell
                    key={i}
                    fill={colors[i % colors.length]}
                    fillOpacity={0.85}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
