"use client"

import { ChevronLeft, MapPin, User, Clock, CreditCard, CheckCircle2, Shield, Calendar, FileText, ChevronDown } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function RequestJoinScreen() {
  const { navigate } = useNavigation()
  const [selectedChild, setSelectedChild] = useState("sofia")
  const [selectedStop, setSelectedStop] = useState("flores")

  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-3 bg-card border-b border-border">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("route-detail")}
            className="p-1.5 -ml-1 rounded-full hover:bg-muted"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-sm font-semibold text-foreground">Solicitar ruta</h1>
            <p className="text-[10px] text-muted-foreground">Ruta Zona Norte - Carlos Ramirez</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 py-3 space-y-3">
        {/* Step indicator */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <span className="text-[10px] font-bold text-primary-foreground">1</span>
            </div>
            <span className="text-[10px] font-medium text-foreground">Datos</span>
          </div>
          <div className="flex-1 h-0.5 bg-muted" />
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
              <span className="text-[10px] font-bold text-muted-foreground">2</span>
            </div>
            <span className="text-[10px] text-muted-foreground">Pago</span>
          </div>
          <div className="flex-1 h-0.5 bg-muted" />
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
              <span className="text-[10px] font-bold text-muted-foreground">3</span>
            </div>
            <span className="text-[10px] text-muted-foreground">Confirmar</span>
          </div>
        </div>

        {/* Select child */}
        <Card className="p-3 rounded-xl">
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <User className="w-3 h-3" />
            Selecciona al estudiante
          </label>
          <div className="space-y-2 mt-2">
            <ChildOption
              name="Sofia Garcia"
              grade="3ro Primaria"
              school="Colegio San Ignacio"
              selected={selectedChild === "sofia"}
              onSelect={() => setSelectedChild("sofia")}
            />
            <ChildOption
              name="Diego Garcia"
              grade="5to Primaria"
              school="Colegio San Ignacio"
              selected={selectedChild === "diego"}
              onSelect={() => setSelectedChild("diego")}
            />
          </div>
        </Card>

        {/* Select stop */}
        <Card className="p-3 rounded-xl">
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <MapPin className="w-3 h-3" />
            Punto de recogida preferido
          </label>
          <div className="space-y-2 mt-2">
            <StopOption
              name="Col. Las Flores"
              time="6:50 AM"
              distance="200m de tu casa"
              selected={selectedStop === "flores"}
              onSelect={() => setSelectedStop("flores")}
            />
            <StopOption
              name="Av. Principal #234"
              time="6:58 AM"
              distance="450m de tu casa"
              selected={selectedStop === "principal"}
              onSelect={() => setSelectedStop("principal")}
            />
          </div>
        </Card>

        {/* Schedule */}
        <Card className="p-3 rounded-xl">
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <Calendar className="w-3 h-3" />
            Fecha de inicio
          </label>
          <div className="flex items-center justify-between mt-2 p-2.5 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Lunes 10 de Marzo</span>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </div>
        </Card>

        {/* Price summary */}
        <Card className="p-3 rounded-xl bg-primary/5 border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-foreground">Resumen de pago</span>
          </div>

          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Mensualidad (1 estudiante)</span>
              <span className="text-xs font-medium text-foreground">$110.00 USD</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Inscripcion (unico pago)</span>
              <span className="text-xs font-medium text-foreground">$15.00 USD</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-green-600">Descuento primer mes</span>
              <span className="text-xs font-medium text-green-600">-$10.00 USD</span>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">Total primer mes</span>
            <span className="text-lg font-bold text-primary">$115.00 USD</span>
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">Luego $110/mes USD</p>
        </Card>

        {/* Terms */}
        <Card className="p-3 rounded-xl">
          <div className="flex items-start gap-2.5">
            <div className="w-5 h-5 rounded border-2 border-primary bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-foreground leading-relaxed">
                Acepto los <span className="text-primary font-medium">terminos de servicio</span> y la <span className="text-primary font-medium">politica de privacidad</span> de RutaSegura.
              </p>
            </div>
          </div>
        </Card>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-4 py-2">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Shield className="w-3.5 h-3.5" />
            <span className="text-[9px]">Pago seguro</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <FileText className="w-3.5 h-3.5" />
            <span className="text-[9px]">Contrato digital</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 pt-2">
        <Button className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/25">
          Continuar al pago
        </Button>
        <p className="text-center text-[10px] text-muted-foreground mt-2">
          El conductor debe aprobar tu solicitud
        </p>
      </div>

      <BottomNav />
    </div>
  )
}

function ChildOption({
  name,
  grade,
  school,
  selected,
  onSelect
}: {
  name: string
  grade: string
  school: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all ${selected
          ? "bg-primary/10 border-2 border-primary"
          : "bg-muted/50 border-2 border-transparent hover:bg-muted"
        }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selected ? "bg-primary" : "bg-muted"
        }`}>
        <User className={`w-5 h-5 ${selected ? "text-primary-foreground" : "text-muted-foreground"}`} />
      </div>
      <div className="flex-1">
        <p className={`text-sm font-medium ${selected ? "text-foreground" : "text-foreground/80"}`}>{name}</p>
        <p className="text-[10px] text-muted-foreground">{grade} - {school}</p>
      </div>
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? "border-primary bg-primary" : "border-muted-foreground/30"
        }`}>
        {selected && <CheckCircle2 className="w-3 h-3 text-primary-foreground" />}
      </div>
    </button>
  )
}

function StopOption({
  name,
  time,
  distance,
  selected,
  onSelect
}: {
  name: string
  time: string
  distance: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all ${selected
          ? "bg-primary/10 border-2 border-primary"
          : "bg-muted/50 border-2 border-transparent hover:bg-muted"
        }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selected ? "bg-primary" : "bg-muted"
        }`}>
        <MapPin className={`w-5 h-5 ${selected ? "text-primary-foreground" : "text-muted-foreground"}`} />
      </div>
      <div className="flex-1">
        <p className={`text-sm font-medium ${selected ? "text-foreground" : "text-foreground/80"}`}>{name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] text-muted-foreground">{time}</span>
          <span className="text-[10px] text-muted-foreground">-</span>
          <span className="text-[10px] text-primary">{distance}</span>
        </div>
      </div>
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? "border-primary bg-primary" : "border-muted-foreground/30"
        }`}>
        {selected && <CheckCircle2 className="w-3 h-3 text-primary-foreground" />}
      </div>
    </button>
  )
}
