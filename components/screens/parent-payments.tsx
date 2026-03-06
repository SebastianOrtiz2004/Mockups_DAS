"use client"

import { CreditCard, Receipt, ChevronRight, CheckCircle, Clock, AlertCircle, Plus, Download, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"

export function ParentPaymentsScreen() {
  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-4">
        <h1 className="text-xl font-bold text-foreground">Pagos</h1>
        <p className="text-muted-foreground text-xs">Gestiona tus pagos y facturas</p>
      </div>

      {/* Balance Card */}
      <div className="px-4 mb-4">
        <Card className="bg-gradient-to-br from-primary to-primary/80 p-4 rounded-2xl border-0 shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative">
            <p className="text-primary-foreground/70 text-xs mb-1">Proximo pago</p>
            <div className="flex items-baseline gap-1 mb-3">
              <span className="text-3xl font-bold text-primary-foreground">$120</span>
              <span className="text-primary-foreground/60 text-sm">USD</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary-foreground/70" />
                <span className="text-primary-foreground/80 text-xs">Vence: 15 Mar 2026</span>
              </div>
              <Badge className="bg-white/20 text-primary-foreground border-0 text-[10px]">
                En 10 dias
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center gap-3 bg-card border border-border rounded-xl p-3 hover:bg-muted transition-colors">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Pagar ahora</p>
              <p className="text-[10px] text-muted-foreground">Tarjeta o transferencia</p>
            </div>
          </button>
          <button className="flex items-center gap-3 bg-card border border-border rounded-xl p-3 hover:bg-muted transition-colors">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Plus className="w-5 h-5 text-accent" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Agregar metodo</p>
              <p className="text-[10px] text-muted-foreground">Nueva tarjeta</p>
            </div>
          </button>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="px-4 mb-4">
        <h2 className="text-sm font-semibold text-foreground mb-3">Metodos de pago</h2>
        <Card className="p-3 rounded-xl border border-border">
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">VISA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">**** **** **** 4582</p>
              <p className="text-[10px] text-muted-foreground">Expira 08/27</p>
            </div>
            <Badge className="bg-accent/10 text-accent border-0 text-[10px]">Principal</Badge>
          </div>
        </Card>
      </div>

      {/* Payment History */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Historial de pagos</h2>
          <button className="text-primary text-xs font-medium flex items-center gap-1">
            <Download className="w-3 h-3" />
            Exportar
          </button>
        </div>

        <div className="space-y-2">
          <PaymentItem
            title="Transporte - Sofia Garcia"
            date="1 Mar 2026"
            amount="$120"
            status="completed"
          />
          <PaymentItem
            title="Transporte - Sofia Garcia"
            date="1 Feb 2026"
            amount="$120"
            status="completed"
          />
          <PaymentItem
            title="Transporte - Diego Garcia"
            date="1 Feb 2026"
            amount="$110"
            status="completed"
          />
          <PaymentItem
            title="Inscripcion - Sofia Garcia"
            date="15 Ene 2026"
            amount="$25"
            status="completed"
          />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function PaymentItem({ title, date, amount, status }: { title: string; date: string; amount: string; status: "completed" | "pending" | "failed" }) {
  const statusConfig = {
    completed: { icon: <CheckCircle className="w-4 h-4" />, color: "text-green-500", bg: "bg-green-500/10" },
    pending: { icon: <Clock className="w-4 h-4" />, color: "text-amber-500", bg: "bg-amber-500/10" },
    failed: { icon: <AlertCircle className="w-4 h-4" />, color: "text-destructive", bg: "bg-destructive/10" }
  }
  const config = statusConfig[status]

  return (
    <Card className="p-3 rounded-xl border border-border">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${config.bg} flex items-center justify-center ${config.color}`}>
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{title}</p>
          <p className="text-[10px] text-muted-foreground">{date}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-foreground">{amount}</p>
          <p className="text-[10px] text-muted-foreground">USD</p>
        </div>
      </div>
    </Card>
  )
}
