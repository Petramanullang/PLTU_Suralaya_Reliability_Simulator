import { cn } from "@/lib/utils";
import type { SimView } from "@/components/dashboard/sidebar";
import { Loader2 } from "lucide-react";

// Interface Data Backend
export interface TableRowData {
  nama: string;
  mtbf: number;
  mttr: number;
  prediksi_frekuensi: number;
  prediksi_downtime: number;
  availability: number;
  rekomendasi?: string;
  kapasitas?: number;
  status?: string;
}

interface MaintenanceTableProps {
  view: SimView;
  data?: TableRowData[];
  isLoading?: boolean;
}

export function MaintenanceTable({
  view,
  data,
  isLoading,
}: MaintenanceTableProps) {
  // Komponen Loading/Empty State
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 flex flex-col items-center justify-center text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <p>Menyusun tabel rekomendasi maintenance...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 flex items-center justify-center text-sm text-muted-foreground">
        Belum ada data. Silakan jalankan simulasi terlebih dahulu.
      </div>
    );
  }

  return (
    <section className="rounded-xl border border-border bg-card overflow-hidden w-full overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-accent/40 border-b border-border text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-5 py-3 whitespace-nowrap">
              {view === "mikro" ? "Komponen" : "Unit Pembangkit"}
            </th>
            {view === "makro" && (
              <th className="px-5 py-3 whitespace-nowrap">Kapasitas</th>
            )}
            <th className="px-5 py-3 whitespace-nowrap">Prediksi MTBF</th>
            <th className="px-5 py-3 whitespace-nowrap">Prediksi MTTR</th>
            <th className="px-5 py-3 whitespace-nowrap">Availability</th>
            <th className="px-5 py-3 whitespace-nowrap">
              {view === "mikro" ? "Rekomendasi" : "Status"}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {data.map((row, i) => (
            <tr
              key={row.nama}
              className={cn(
                "transition-colors hover:bg-accent/30",
                i % 2 === 0 ? "bg-transparent" : "bg-accent/10",
              )}
            >
              <td className="px-5 py-3 font-medium text-foreground whitespace-nowrap">
                {row.nama}
              </td>

              {view === "makro" && (
                <td className="px-5 py-3 tabular-nums text-muted-foreground">
                  {row.kapasitas} MW
                </td>
              )}

              <td className="px-5 py-3 tabular-nums text-muted-foreground">
                {row.mtbf} jam
              </td>
              <td className="px-5 py-3 tabular-nums text-muted-foreground">
                {row.mttr} jam
              </td>

              <td className="px-5 py-3 tabular-nums whitespace-nowrap">
                <span
                  className={cn(
                    "font-semibold",
                    row.availability >= 99
                      ? "text-emerald-400"
                      : row.availability >= 98
                        ? "text-primary"
                        : "text-amber-400",
                  )}
                >
                  {row.availability.toFixed(2)}%
                </span>
              </td>

              <td className="px-5 py-3">
                {view === "mikro" ? (
                  <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                    {row.rekomendasi}
                  </span>
                ) : (
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
                      row.status === "Optimal"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                        : row.status === "Normal"
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-amber-400/30 bg-amber-400/10 text-amber-400",
                    )}
                  >
                    {row.status}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
