"use client"

import { Bell, Play, AlertTriangle, MapPin, Clock, Users, DollarSign, Navigation } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function DriverHomeScreen() {
  const { navigate } = useNavigation()

  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-xs">Bienvenido</p>
            <h1 className="text-lg font-bold text-foreground">Roberto Mendez</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-full bg-card border border-border">
              <Bell className="w-4 h-4 text-foreground" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-destructive rounded-full" />
            </button>
            <Avatar className="w-9 h-9 border-2 border-primary">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">RM</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      {/* Today's Route */}
      <div className="px-4 mb-4">
        <Card className="bg-gradient-to-br from-primary to-primary/80 p-3.5 rounded-2xl border-0 shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-primary-foreground/90 text-sm font-medium">Ruta de hoy</h2>
              <Badge className="bg-white/20 text-primary-foreground border-0 text-[10px] px-2">
                Manana
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-3">
              <div className="text-center">
                <p className="text-xl font-bold text-primary-foreground">12</p>
                <p className="text-[10px] text-primary-foreground/70">Estudiantes</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-primary-foreground">5</p>
                <p className="text-[10px] text-primary-foreground/70">Paradas</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-primary-foreground">45</p>
                <p className="text-[10px] text-primary-foreground/70">Min. est.</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 mb-3">
              <Clock className="w-3.5 h-3.5 text-primary-foreground/70" />
              <span className="text-xs text-primary-foreground/70">7:00 AM - 7:45 AM</span>
            </div>

            <button
              onClick={() => navigate("route-map")}
              className="w-full bg-primary-foreground text-primary py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-primary-foreground/90 transition-colors"
            >
              <Play className="w-5 h-5" fill="currentColor" />
              Iniciar Ruta
            </button>
          </div>
        </Card>
      </div>

      {/* Stats */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-2 gap-2">
          <Card
            className="p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => navigate("driver-earnings")}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Ingresos del mes</p>
                <p className="text-base font-bold text-foreground">$920 USD</p>
              </div>
            </div>
            <Progress value={75} className="h-1" />
            <p className="text-[10px] text-muted-foreground mt-1">75% de la meta</p>
          </Card>

          <Card className="p-3 rounded-xl border border-border">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Puntualidad</p>
                <p className="text-base font-bold text-foreground">98%</p>
              </div>
            </div>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map(i => (
                <svg key={i} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Emergency */}
      <div className="px-4 mb-4">
        <button className="w-full bg-destructive text-destructive-foreground py-3.5 rounded-xl flex items-center justify-center gap-2 font-semibold shadow-lg hover:bg-destructive/90 transition-colors">
          <AlertTriangle className="w-5 h-5" />
          EMERGENCIA
        </button>
      </div>

      {/* Next Stops */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-foreground">Proximas paradas</h2>
          <button
            onClick={() => navigate("driver-passengers")}
            className="text-primary text-xs font-medium"
          >
            Ver todas
          </button>
        </div>

        <div className="space-y-1.5">
          <StopCard
            address="Av. Principal #456"
            students={["Sofia G.", "Pedro M."]}
            time="7:05"
            isNext
            onClick={() => navigate("route-map")}
          />
          <StopCard
            address="Calle Los Pinos #789"
            students={["Maria L."]}
            time="7:12"
            onClick={() => navigate("route-map")}
          />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function StopCard({
  address,
  students,
  time,
  isNext = false,
  onClick
}: {
  address: string
  students: string[]
  time: string
  isNext?: boolean
  onClick: () => void
}) {
  return (
    <Card
      className={`p-2.5 rounded-xl border cursor-pointer hover:bg-muted/50 transition-colors ${isNext ? "border-primary bg-primary/5" : "border-border"}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-2">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isNext ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}>
          <MapPin className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-medium text-foreground truncate">{address}</h4>
          <p className="text-[10px] text-muted-foreground truncate">{students.join(", ")}</p>
        </div>
        <div className="text-right">
          <p className={`text-xs font-medium ${isNext ? "text-primary" : "text-muted-foreground"}`}>{time} AM</p>
          <p className="text-[10px] text-muted-foreground">{students.length} est.</p>
        </div>
        {isNext && (
          <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
            <Navigation className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </Card>
  )
}
