"use client"

import { MapPin, Search, Filter, Star, Clock, Users, ChevronRight, Bus, Shield, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function ParentRoutesScreen() {
  const { navigate } = useNavigation()

  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-3">
        <h1 className="text-xl font-bold text-foreground">Rutas</h1>
        <p className="text-muted-foreground text-xs">Encuentra y gestiona rutas escolares</p>
      </div>

      {/* Search Bar */}
      <div className="px-4 mb-3">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-card rounded-xl px-3 py-2.5 border border-border">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar por colegio o zona..."
              className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground text-foreground"
            />
          </div>
          <button className="p-2.5 rounded-xl bg-card border border-border">
            <Filter className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* My Active Routes */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-foreground">Mis rutas activas</h2>
          <button
            onClick={() => navigate("parent-search")}
            className="text-primary text-xs font-medium flex items-center gap-1"
          >
            <Plus className="w-3 h-3" />
            Agregar
          </button>
        </div>

        <div className="space-y-2">
          <ActiveRouteCard
            driverName="Roberto Mendez"
            school="Colegio San Ignacio"
            children={["Sofia G.", "Diego G."]}
            time="7:00 AM"
            status="active"
            onClick={() => navigate("route-detail")}
          />
        </div>
      </div>

      {/* Recommended Routes */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-foreground">Rutas recomendadas</h2>
          <button
            onClick={() => navigate("parent-search")}
            className="text-primary text-xs font-medium"
          >
            Ver todas
          </button>
        </div>

        <div className="space-y-2">
          <RouteCard
            driverName="Carlos Ramirez"
            school="Colegio Montessori"
            rating={4.9}
            reviews={127}
            price="$110 USD"
            time="6:45 AM"
            distance="1.2 km"
            seats={3}
            verified
            onClick={() => navigate("route-detail")}
          />
          <RouteCard
            driverName="Ana Martinez"
            school="Instituto Cervantes"
            rating={4.8}
            reviews={89}
            price="$125 USD"
            time="7:15 AM"
            distance="0.8 km"
            seats={2}
            verified
            onClick={() => navigate("route-detail")}
          />
          <RouteCard
            driverName="Miguel Torres"
            school="Colegio San Ignacio"
            rating={4.7}
            reviews={64}
            price="$105 USD"
            time="7:00 AM"
            distance="1.5 km"
            seats={5}
            onClick={() => navigate("route-detail")}
          />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function ActiveRouteCard({
  driverName,
  school,
  children,
  time,
  status,
  onClick
}: {
  driverName: string
  school: string
  children: string[]
  time: string
  status: "active" | "paused"
  onClick: () => void
}) {
  return (
    <Card
      className="p-3 rounded-xl border border-primary/30 bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12 border-2 border-primary">
          <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
            {driverName.split(" ").map(n => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="font-semibold text-foreground text-sm">{driverName}</h3>
            <Badge className="bg-accent/10 text-accent border-0 text-[9px] px-1.5">Activa</Badge>
          </div>
          <p className="text-muted-foreground text-xs truncate">{school}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
              <Users className="w-3 h-3" />
              {children.join(", ")}
            </span>
            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {time}
            </span>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </div>
    </Card>
  )
}

function RouteCard({
  driverName,
  school,
  rating,
  reviews,
  price,
  time,
  distance,
  seats,
  verified,
  onClick
}: {
  driverName: string
  school: string
  rating: number
  reviews: number
  price: string
  time: string
  distance: string
  seats: number
  verified?: boolean
  onClick: () => void
}) {
  return (
    <Card
      className="p-3 rounded-xl border border-border cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <Avatar className="w-11 h-11 border border-border">
          <AvatarFallback className="bg-muted text-muted-foreground text-sm font-semibold">
            {driverName.split(" ").map(n => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <h3 className="font-semibold text-foreground text-sm">{driverName}</h3>
            {verified && <Shield className="w-3.5 h-3.5 text-primary" />}
          </div>
          <p className="text-muted-foreground text-xs truncate mb-1.5">{school}</p>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-[10px] text-foreground flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
              {rating} ({reviews})
            </span>
            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {time}
            </span>
            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {distance}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-foreground">{price}</p>
          <p className="text-[9px] text-muted-foreground">/mes</p>
          <Badge className={`mt-1 border-0 text-[9px] px-1.5 ${seats > 2 ? "bg-accent/10 text-accent" : "bg-amber-500/10 text-amber-600"}`}>
            {seats} cupos
          </Badge>
        </div>
      </div>
    </Card>
  )
}
