"use client";

import { useState, useEffect } from "react";
import { AvailabilityChart } from "@/components/dashboard/availability-chart";
import { ControlPanel } from "@/components/dashboard/control-panel";
import { DowntimeChart } from "@/components/dashboard/downtime-chart";
import { Header } from "@/components/dashboard/header";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { MaintenanceTable } from "@/components/dashboard/maintenance-table";
import { Sidebar, type SimView } from "@/components/dashboard/sidebar";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<SimView>("mikro");

  const [dataMikro, setDataMikro] = useState<any>(null);
  const [dataMakro, setDataMakro] = useState<any>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  // 1. MENGAMBIL DATA DARI LOCAL STORAGE SAAT HALAMAN DIMUAT (REFRESH)
  useEffect(() => {
    const savedMikro = localStorage.getItem("pltuDataMikro");
    const savedMakro = localStorage.getItem("pltuDataMakro");

    if (savedMikro) {
      setDataMikro(JSON.parse(savedMikro));
    }
    if (savedMakro) {
      setDataMakro(JSON.parse(savedMakro));
    }
  }, []);

  const handleJalankanSimulasi = async (
    days: number = 365,
    iterations: number = 1000,
  ) => {
    setIsSimulating(true);

    try {
      const [responseMikro, responseMakro] = await Promise.all([
        fetch(
          "https://pltu-suralaya-reliability-simulator.onrender.com/api/simulate/mikro",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ days, iterations }),
          },
        ),
        fetch(
          "https://pltu-suralaya-reliability-simulator.onrender.com/api/simulate/makro",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ days, iterations }),
          },
        ),
      ]);

      if (!responseMikro.ok || !responseMakro.ok) {
        throw new Error("Gagal mengambil data simulasi dari server");
      }

      const resultMikro = await responseMikro.json();
      const resultMakro = await responseMakro.json();

      // Update State React
      setDataMikro(resultMikro);
      setDataMakro(resultMakro);

      // 2. MENYIMPAN DATA BARU KE LOCAL STORAGE
      localStorage.setItem("pltuDataMikro", JSON.stringify(resultMikro));
      localStorage.setItem("pltuDataMakro", JSON.stringify(resultMakro));
    } catch (error) {
      console.error("Error simulasi:", error);
      alert("Gagal terhubung ke API Python. Pastikan server uvicorn menyala.");
    } finally {
      setIsSimulating(false);
    }
  };

  const handleTabChange = (tab: SimView) => {
    setActiveTab(tab);
  };

  const currentData = activeTab === "mikro" ? dataMikro : dataMakro;

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Header />

        <main className="flex-1 overflow-y-auto p-5 space-y-4">
          <ControlPanel
            onSimulate={handleJalankanSimulasi}
            isSimulating={isSimulating}
          />

          <KpiCards
            view={activeTab}
            data={currentData?.kpi}
            isLoading={isSimulating}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-72">
            <div className="lg:col-span-2">
              <AvailabilityChart
                data={currentData?.table}
                isLoading={isSimulating}
              />
            </div>
            <div className="lg:col-span-1">
              <DowntimeChart
                view={activeTab}
                data={currentData?.chart_bar}
                isLoading={isSimulating}
              />
            </div>
          </div>

          <div className="pb-5">
            <MaintenanceTable
              view={activeTab}
              data={currentData?.table}
              isLoading={isSimulating}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
