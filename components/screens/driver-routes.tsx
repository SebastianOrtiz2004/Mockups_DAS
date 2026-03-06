"use client"

import { Plus, MapPin, Clock, Users, DollarSign, ChevronRight, Route, TrendingUp, Settings, MoreVertical } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function DriverRoutesScreen() {
  const { navigate } = useNavigation()

  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-3 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-lg font-bold text-foreground">Mis Rutas</h1>
            <p className="text-xs text-muted-foreground">Gestiona tus rutas escolares</p>
          </div>
          <Button size="sm" className="rounded-xl h-9 px-3 bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-1" />
            <span className="text-xs">Nueva</span>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <Card className="p-2.5 rounded-xl text-center">
            <p className="text-lg font-bold text-primary">2</p>
            <p className="text-[9px] text-muted-foreground">Rutas activas</p>
          </Card>
          <Card className="p-2.5 rounded-xl text-center">
            <p className="text-lg font-bold text-foreground">18</p>
            <p className="text-[9px] text-muted-foreground">Estudiantes</p>
          </Card>
          <Card className="p-2.5 rounded-xl text-center">
            <p className="text-lg font-bold text-green-600">$920 USD</p>
            <p className="text-[9px] text-muted-foreground">Ingresos/mes</p>
          </Card>
        </div>
      </div>

      {/* Routes List */}
      <div className="px-4 py-3 space-y-3">
        <RouteCard
          name="Ruta Zona Norte"
          school="Colegio San Ignacio"
          schedule="6:50 - 7:35 AM"
          students={9}
          maxStudents={12}
          stops={5}
          earnings={9200}
          isActive
          onViewMap={() => navigate("route-map")}
        />
        <RouteCard
          name="Ruta Residencial Sur"
          school="Instituto Moderno"
          schedule="7:00 - 7:50 AM"
          students={9}
          maxStudents={12}
          stops={6}
          earnings={9200}
          isActive
          onViewMap={() => navigate("route-map")}
        />

        {/* Pending requests */}
        <Card className="p-3 rounded-xl border-amber-500/30 bg-amber-500/5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Users className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Solicitudes pendientes</p>
                <p className="text-[10px] text-muted-foreground">3 familias quieren unirse</p>
              </div>
            </div>
            <Badge className="bg-amber-500 text-white border-0 text-[10px]">3</Badge>
          </div>
          <Button variant="outline" size="sm" className="w-full h-8 rounded-lg text-xs border-amber-500/50 text-amber-600 hover:bg-amber-500/10">
            Ver solicitudes
            <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </Card>

        {/* Tips section */}
        <Card className="p-3 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground mb-0.5">Aumenta tus ingresos</p>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Tienes 6 cupos disponibles. Comparte tu ruta en la app para recibir mas solicitudes.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  )
}

function RouteCard({
  name,
  school,
  schedule,
  students,
  maxStudents,
  stops,
  earnings,
  isActive,
  onViewMap
}: {
  name: string
  school: string
  schedule: string
  students: number
  maxStudents: number
  stops: number
  earnings: number
  isActive?: boolean
  onViewMap: () => void
}) {
  return (
    <Card className="p-3 rounded-xl overflow-hidden">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2.5">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isActive ? "bg-primary/10" : "bg-muted"
            }`}>
            <Route className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-semibold text-foreground text-sm">{name}</h3>
              {isActive && (
                <Badge className="bg-green-500/20 text-green-600 border-0 text-[8px] px-1.5">Activa</Badge>
              )}
            </div>
            <p className="text-[10px] text-muted-foreground">{school}</p>
          </div>
        </div>
        <button className="p-1.5 hover:bg-muted rounded-lg -mr-1">
          <MoreVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1.5 mb-2">
        <div className="bg-muted/50 rounded-lg p-2 text-center">
          <Clock className="w-3 h-3 text-muted-foreground mx-auto mb-0.5" />
          <p className="text-[9px] text-foreground font-medium">{schedule.split(" ")[0]}</p>
        </div>
        <div className="bg-muted/50 rounded-lg p-2 text-center">
          <Users className="w-3 h-3 text-muted-foreground mx-auto mb-0.5" />
          <p className="text-[9px] text-foreground font-medium">{students}/{maxStudents}</p>
        </div>
        <div className="bg-muted/50 rounded-lg p-2 text-center">
          <MapPin className="w-3 h-3 text-muted-foreground mx-auto mb-0.5" />
          <p className="text-[9px] text-foreground font-medium">{stops} paradas</p>
        </div>
        <div className="bg-green-500/10 rounded-lg p-2 text-center">
          <DollarSign className="w-3 h-3 text-green-600 mx-auto mb-0.5" />
          <p className="text-[9px] text-green-600 font-medium">${(earnings / 1000).toFixed(1)}k</p>
        </div>
      </div>

      {/* Capacity bar */}
      <div className="mb-2">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[9px] text-muted-foreground">Ocupacion</span>
          <span className="text-[9px] font-medium text-foreground">{Math.round((students / maxStudents) * 100)}%</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${(students / maxStudents) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex gap-1.5">
        <Button variant="outline" size="sm" className="flex-1 h-8 rounded-lg text-[10px]">
          <Settings className="w-3 h-3 mr-1" />
          Editar
        </Button>
        <Button
          size="sm"
          className="flex-1 h-8 rounded-lg text-[10px] bg-primary hover:bg-primary/90"
          onClick={onViewMap}
        >
          <MapPin className="w-3 h-3 mr-1" />
          Ver mapa
        </Button>
      </div>
    </Card>
  )
}
