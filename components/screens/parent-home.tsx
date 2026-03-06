"use client"

import { MapPin, Bell, Search, ChevronRight, Bus, Clock, Shield, User, AlertTriangle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function ParentHomeScreen() {
  const { navigate } = useNavigation()

  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-muted-foreground text-xs">Buenos dias</p>
            <h1 className="text-lg font-bold text-foreground">Maria Garcia</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-full bg-card border border-border">
              <Bell className="w-4 h-4 text-foreground" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-destructive rounded-full" />
            </button>
            <Avatar className="w-9 h-9 border-2 border-primary">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">MG</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 mb-4">
        <button 
          onClick={() => navigate("parent-routes")}
          className="w-full flex items-center gap-2 bg-card rounded-xl px-3 py-2.5 border border-border"
        >
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="flex-1 text-xs text-muted-foreground text-left">Buscar rutas o colegios...</span>
        </button>
      </div>

      {/* Active Tracking Card */}
      <div className="px-4 mb-4">
        <Card 
          className="bg-gradient-to-br from-primary to-primary/80 p-3.5 rounded-2xl border-0 shadow-lg overflow-hidden relative cursor-pointer"
          onClick={() => navigate("parent-tracking")}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                <span className="text-primary-foreground/90 text-xs font-medium">En camino al colegio</span>
              </div>
              <Badge className="bg-white/20 text-primary-foreground border-0 text-[10px] px-2 py-0.5">
                EN VIVO
              </Badge>
            </div>
            
            <div className="flex items-center gap-2.5 mb-3">
              <Avatar className="w-10 h-10 border-2 border-white/30">
                <AvatarFallback className="bg-white/20 text-primary-foreground text-sm">SG</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-primary-foreground text-sm">Sofia Garcia</h3>
                <p className="text-primary-foreground/70 text-xs truncate">Colegio San Ignacio</p>
              </div>
              <div className="text-right">
                <p className="text-primary-foreground font-bold text-base">8 min</p>
                <p className="text-primary-foreground/60 text-[10px]">llegada est.</p>
              </div>
            </div>

            <div className="w-full bg-white/20 hover:bg-white/30 text-primary-foreground py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm font-medium">
              <MapPin className="w-4 h-4" />
              Ver ubicacion en tiempo real
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mb-4">
        <h2 className="text-sm font-semibold text-foreground mb-2.5">Acciones rapidas</h2>
        <div className="grid grid-cols-3 gap-2">
          <button 
            onClick={() => navigate("parent-routes")}
            className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-card border border-border hover:bg-muted transition-colors"
          >
            <div className="text-primary"><Bus className="w-5 h-5" /></div>
            <span className="text-[10px] font-medium text-foreground text-center leading-tight">Buscar rutas</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-card border border-border hover:bg-muted transition-colors">
            <div className="text-primary"><Clock className="w-5 h-5" /></div>
            <span className="text-[10px] font-medium text-foreground text-center leading-tight">Inasistencia</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-destructive/10 border border-destructive/20 hover:bg-destructive/20 transition-colors">
            <div className="text-destructive"><AlertTriangle className="w-5 h-5" /></div>
            <span className="text-[10px] font-medium text-destructive text-center leading-tight">Emergencia</span>
          </button>
        </div>
      </div>

      {/* Children List */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-semibold text-foreground">Mis hijos</h2>
          <button className="text-primary text-xs font-medium">+ Agregar</button>
        </div>
        
        <div className="space-y-2">
          <ChildCard 
            name="Sofia Garcia" 
            school="Colegio San Ignacio"
            status="en_route"
            time="8 min"
            initials="SG"
            onClick={() => navigate("parent-tracking")}
          />
          <ChildCard 
            name="Diego Garcia" 
            school="Colegio San Ignacio"
            status="at_school"
            time="Llego 7:45"
            initials="DG"
            onClick={() => {}}
          />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function ChildCard({ name, school, status, time, initials, onClick }: { 
  name: string
  school: string
  status: string
  time: string
  initials: string
  onClick: () => void
}) {
  const statusConfig = {
    en_route: { color: "bg-primary", text: "En camino", textColor: "text-primary" },
    at_school: { color: "bg-green-500", text: "En el colegio", textColor: "text-green-600" },
    at_home: { color: "bg-muted-foreground", text: "En casa", textColor: "text-muted-foreground" }
  }
  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.at_home

  return (
    <Card 
      className="p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-center gap-2.5">
        <Avatar className="w-10 h-10 border border-border">
          <AvatarFallback className="bg-muted text-muted-foreground text-sm font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-sm">{name}</h3>
          <p className="text-muted-foreground text-xs truncate">{school}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 mb-0.5">
            <div className={`w-1.5 h-1.5 rounded-full ${config.color}`} />
            <span className={`text-[10px] font-medium ${config.textColor}`}>{config.text}</span>
          </div>
          <p className="text-xs text-muted-foreground">{time}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      </div>
    </Card>
  )
}
