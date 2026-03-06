"use client"

import { ChevronLeft, Search, Filter, MapPin, Clock, Star, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function ParentSearchScreen() {
  const { navigate } = useNavigation()

  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-3 bg-card border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <button
            onClick={() => navigate("parent-routes")}
            className="p-1.5 -ml-1 rounded-full hover:bg-muted"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-sm font-semibold text-foreground">Buscar rutas</h1>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 bg-muted rounded-xl px-3 py-2 mb-3">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Colegio, zona o direccion..."
            className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground text-foreground"
            defaultValue="Colegio San Ignacio"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          <FilterChip label="Manana" active />
          <FilterChip label="Tarde" />
          <FilterChip label="< 2 km" />
          <FilterChip label="Con cupos" />
        </div>
      </div>

      {/* Results */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-muted-foreground">8 rutas disponibles</p>
          <button className="flex items-center gap-1 text-primary text-xs font-medium">
            <Filter className="w-3.5 h-3.5" />
            Filtros
          </button>
        </div>

        <div className="space-y-2">
          <RouteCard
            driverName="Carlos Ramirez"
            vehicle="Toyota Hiace"
            rating={4.9}
            reviews={127}
            distance="1.2 km"
            time="6:50 - 7:35 AM"
            price="$110/mes USD"
            spots={3}
            isVerified
            onClick={() => navigate("route-detail")}
          />
          <RouteCard
            driverName="Ana Martinez"
            vehicle="Hyundai H1"
            rating={4.8}
            reviews={89}
            distance="0.8 km"
            time="7:15 - 8:00 AM"
            price="$125/mes USD"
            spots={2}
            isVerified
            onClick={() => navigate("route-detail")}
          />
          <RouteCard
            driverName="Miguel Torres"
            vehicle="Mercedes Sprinter"
            rating={4.7}
            reviews={64}
            distance="1.5 km"
            time="7:00 - 7:50 AM"
            price="$105/mes USD"
            spots={5}
            onClick={() => navigate("route-detail")}
          />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function FilterChip({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button className={`px-3 py-1.5 rounded-full text-[10px] font-medium whitespace-nowrap transition-colors ${active
        ? "bg-primary text-primary-foreground"
        : "bg-muted text-muted-foreground hover:bg-muted/80"
      }`}>
      {label}
    </button>
  )
}

function RouteCard({
  driverName,
  vehicle,
  rating,
  reviews,
  distance,
  time,
  price,
  spots,
  isVerified = false,
  onClick
}: {
  driverName: string
  vehicle: string
  rating: number
  reviews: number
  distance: string
  time: string
  price: string
  spots: number
  isVerified?: boolean
  onClick: () => void
}) {
  return (
    <Card
      className="p-3 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start gap-2.5 mb-2">
        <Avatar className="w-10 h-10 border border-border">
          <AvatarFallback className="bg-muted text-muted-foreground text-sm font-semibold">
            {driverName.split(" ").map(n => n[0]).join("")}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold text-foreground text-sm truncate">{driverName}</h3>
            {isVerified && (
              <Badge className="bg-green-500/20 text-green-600 border-0 text-[9px] px-1.5 py-0">Verificado</Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground">{vehicle}</p>
          <div className="flex items-center gap-0.5 mt-0.5">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-foreground">{rating}</span>
            <span className="text-[10px] text-muted-foreground">({reviews})</span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm font-bold text-primary">{price}</p>
          <Badge variant="outline" className={`text-[9px] px-1.5 ${spots <= 2 ? "border-amber-500 text-amber-600" : ""}`}>
            {spots} cupos
          </Badge>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">{distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">{time}</span>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>
    </Card>
  )
}
