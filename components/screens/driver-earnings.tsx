"use client"

import { DollarSign, TrendingUp, Calendar, Download, ChevronRight, ArrowUpRight, ArrowDownRight, Clock, Users, Bus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"

export function DriverEarningsScreen() {
  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Ingresos</h1>
            <p className="text-muted-foreground text-xs">Marzo 2026</p>
          </div>
          <button className="p-2 rounded-full bg-card border border-border">
            <Download className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Total Earnings Card */}
      <div className="px-4 mb-4">
        <Card className="bg-gradient-to-br from-primary to-primary/80 p-4 rounded-2xl border-0 shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative">
            <p className="text-primary-foreground/70 text-xs mb-1">Total del mes</p>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold text-primary-foreground">$920</span>
              <span className="text-primary-foreground/60 text-sm">USD</span>
            </div>

            <div className="flex items-center gap-2">
              <Badge className="bg-white/20 text-primary-foreground border-0 text-[10px] flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +12% vs mes anterior
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Stats Grid */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<Bus className="w-4 h-4" />}
            label="Viajes completados"
            value="42"
            trend="+5"
            trendUp
          />
          <StatCard
            icon={<Users className="w-4 h-4" />}
            label="Estudiantes activos"
            value="18"
            trend="+2"
            trendUp
          />
          <StatCard
            icon={<Clock className="w-4 h-4" />}
            label="Horas manejadas"
            value="68h"
            trend="-3h"
            trendUp={false}
          />
          <StatCard
            icon={<DollarSign className="w-4 h-4" />}
            label="Promedio por viaje"
            value="$22"
            trend="+$1"
            trendUp
          />
        </div>
      </div>

      {/* Weekly Chart Placeholder */}
      <div className="px-4 mb-4">
        <Card className="p-4 rounded-xl border border-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground">Esta semana</h3>
            <span className="text-xs text-primary font-medium">$210</span>
          </div>
          <div className="flex items-end justify-between h-24 gap-2">
            {[65, 85, 45, 90, 70, 55, 80].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t-md transition-all ${i === 3 ? "bg-primary" : "bg-primary/30"}`}
                  style={{ height: `${height}%` }}
                />
                <span className="text-[9px] text-muted-foreground">
                  {["L", "M", "Mi", "J", "V", "S", "D"][i]}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Transactions */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Transacciones recientes</h2>
          <button className="text-primary text-xs font-medium">Ver todo</button>
        </div>

        <div className="space-y-2">
          <TransactionItem
            title="Pago mensual - Familia Garcia"
            date="1 Mar 2026"
            amount="+$230"
            type="income"
          />
          <TransactionItem
            title="Pago mensual - Familia Lopez"
            date="1 Mar 2026"
            amount="+$110"
            type="income"
          />
          <TransactionItem
            title="Comision RutaSegura (5%)"
            date="28 Feb 2026"
            amount="-$46"
            type="fee"
          />
          <TransactionItem
            title="Pago mensual - Familia Martinez"
            date="28 Feb 2026"
            amount="+$120"
            type="income"
          />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function StatCard({ icon, label, value, trend, trendUp }: {
  icon: React.ReactNode
  label: string
  value: string
  trend: string
  trendUp: boolean
}) {
  return (
    <Card className="p-3 rounded-xl border border-border">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </div>
      <p className="text-xl font-bold text-foreground mb-0.5">{value}</p>
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-muted-foreground">{label}</p>
        <span className={`text-[10px] font-medium flex items-center gap-0.5 ${trendUp ? "text-green-500" : "text-amber-500"}`}>
          {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </span>
      </div>
    </Card>
  )
}

function TransactionItem({ title, date, amount, type }: {
  title: string
  date: string
  amount: string
  type: "income" | "fee"
}) {
  return (
    <Card className="p-3 rounded-xl border border-border">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${type === "income" ? "bg-green-500/10" : "bg-amber-500/10"
          }`}>
          <DollarSign className={`w-5 h-5 ${type === "income" ? "text-green-500" : "text-amber-500"}`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{title}</p>
          <p className="text-[10px] text-muted-foreground">{date}</p>
        </div>
        <span className={`text-sm font-semibold ${type === "income" ? "text-green-500" : "text-amber-500"}`}>
          {amount}
        </span>
      </div>
    </Card>
  )
}
