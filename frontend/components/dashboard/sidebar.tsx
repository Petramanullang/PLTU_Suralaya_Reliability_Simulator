"use client"

import { cn } from "@/lib/utils"
import { Cpu, Layers } from "lucide-react"

export type SimView = "mikro" | "makro"

const navItems: { label: string; icon: typeof Cpu; id: SimView }[] = [
  { label: "Simulasi Mikro (Pulverizer)", icon: Cpu, id: "mikro" },
  { label: "Simulasi Makro (Unit 1-4)", icon: Layers, id: "makro" },
]

interface SidebarProps {
  activeTab: SimView
  onTabChange: (id: SimView) => void
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="flex h-screen w-56 flex-col shrink-0 border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/30">
          <Cpu className="h-3.5 w-3.5 text-primary" />
        </div>
        <p className="text-xs font-semibold text-foreground leading-tight">PLTU Suralaya</p>
      </div>

      {/* Navigation — exactly two items */}
      <nav className="flex flex-col gap-1 px-3 pt-4 flex-1">
        {navItems.map(({ label, icon: Icon, id }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={cn(
              "flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-all w-full",
              activeTab === id
                ? "bg-primary/10 text-primary ring-1 ring-primary/20"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <Icon className={cn("h-3.5 w-3.5 shrink-0 mt-0.5", activeTab === id ? "text-primary" : "text-muted-foreground")} />
            <span className="leading-snug">{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
