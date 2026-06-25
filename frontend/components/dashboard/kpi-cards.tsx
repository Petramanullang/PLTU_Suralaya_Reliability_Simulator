import { cn } from "@/lib/utils";
import { AlertTriangle, Loader2 } from "lucide-react";
import type { SimView } from "@/components/dashboard/sidebar";

// 1. Definisikan tipe data dari Backend
export interface KpiData {
  avg_availability: number;
  total_downtime: number;
  total_frekuensi: number;
  critical_name: string;
}

interface KpiCardsProps {
  view: SimView;
  data?: KpiData;
  isLoading?: boolean;
}

// Komponen kartu individual
function KpiCard({
  title,
  value,
  sub,
  warning,
  isLoading,
}: {
  title: string;
  value: string;
  sub?: string;
  warning?: boolean;
  isLoading?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border bg-card px-5 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </p>

      {isLoading ? (
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground my-1" />
      ) : (
        <p
          className={cn(
            "text-2xl font-bold tracking-tight",
            warning ? "text-amber-400" : "text-foreground",
          )}
        >
          {value}
        </p>
      )}

      {sub && !isLoading && (
        <p className="text-xs text-muted-foreground">{sub}</p>
      )}

      {warning && !isLoading && (
        <span className="inline-flex items-center gap-1 self-start rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] font-medium text-amber-400">
          <AlertTriangle className="h-2.5 w-2.5" />
          Warning
        </span>
      )}
    </div>
  );
}

export function KpiCards({ view, data, isLoading }: KpiCardsProps) {
  // Jika API belum ditembak (data kosong), tampilkan angka 0 sebagai placeholder
  const safeData = data || {
    avg_availability: 0,
    total_downtime: 0,
    total_frekuensi: 0,
    critical_name: "Belum ada data",
  };

  return (
    <section
      aria-label="Key Performance Indicators"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <KpiCard
        title="Rata-rata Ketersediaan"
        value={`${safeData.avg_availability}%`}
        sub={view === "mikro" ? "Rata-rata komponen" : "Rata-rata pembangkit"}
        isLoading={isLoading}
      />
      <KpiCard
        title="Total Downtime"
        value={`${safeData.total_downtime} jam`}
        sub="Akumulasi waktu perbaikan"
        isLoading={isLoading}
      />
      <KpiCard
        title="Frekuensi Gangguan"
        value={`${safeData.total_frekuensi}x`}
        sub="Kejadian / tahun"
        isLoading={isLoading}
      />
      <KpiCard
        title={view === "mikro" ? "Critical Component" : "Critical Unit"}
        value={safeData.critical_name}
        warning={safeData.critical_name !== "Belum ada data"}
        isLoading={isLoading}
      />
    </section>
  );
}
