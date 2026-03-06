"use client"

import { ChevronLeft, Navigation, Play, Pause, MapPin, Clock, Phone, AlertTriangle, Volume2, ChevronUp, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { useNavigation } from "./navigation-context"

export function RouteMapScreen() {
  const { navigate } = useNavigation()
  const [isExpanded, setIsExpanded] = useState(false)
  const [isNavigating, setIsNavigating] = useState(true)
  
  const stops = [
    { name: "Col. Las Flores", time: "6:50 AM", status: "completed", student: "Sofia G." },
    { name: "Av. Principal #234", time: "6:58 AM", status: "completed", student: "Diego R." },
    { name: "Residencial del Valle", time: "7:08 AM", status: "current", student: "Ana L." },
    { name: "Plaza Central", time: "7:18 AM", status: "pending", student: "Carlos P." },
    { name: "Colegio San Ignacio", time: "7:35 AM", status: "pending", student: null },
  ]

  return (
    <div className="min-h-full bg-background pt-14 relative">
      {/* Full screen map */}
      <div className="absolute inset-0 pt-14 bg-gradient-to-b from-primary/5 to-accent/5">
        <svg className="w-full h-full" viewBox="0 0 300 500" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="mapGridDriver" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/10" />
            </pattern>
            <linearGradient id="routeGradientDriver" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className="text-green-500" stopColor="currentColor" />
              <stop offset="50%" className="text-primary" stopColor="currentColor" />
              <stop offset="100%" className="text-primary/50" stopColor="currentColor" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapGridDriver)" />
          
          <path d="M 0 150 L 300 150" stroke="currentColor" strokeWidth="8" className="text-muted/30" />
          <path d="M 0 280 L 300 280" stroke="currentColor" strokeWidth="6" className="text-muted/30" />
          <path d="M 150 0 L 150 500" stroke="currentColor" strokeWidth="8" className="text-muted/30" />
          
          <path 
            d="M 50 420 Q 80 380 100 350 T 130 280 T 150 220 T 180 150 T 230 80" 
            fill="none" 
            stroke="url(#routeGradientDriver)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          <circle cx="50" cy="420" r="10" className="fill-green-500" />
          <circle cx="50" cy="420" r="6" className="fill-card" />
          <circle cx="50" cy="420" r="4" className="fill-green-500" />
          
          <circle cx="100" cy="350" r="10" className="fill-green-500" />
          <circle cx="100" cy="350" r="6" className="fill-card" />
          <circle cx="100" cy="350" r="4" className="fill-green-500" />
          
          <circle cx="130" cy="280" r="20" className="fill-primary/20">
            <animate attributeName="r" values="15;25;15" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0.2;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="130" cy="280" r="12" className="fill-primary" />
          <circle cx="130" cy="280" r="6" className="fill-card" />
          
          <circle cx="180" cy="150" r="8" className="fill-muted stroke-border" strokeWidth="2" />
          
          <circle cx="230" cy="80" r="14" className="fill-accent" />
          <text x="230" y="85" textAnchor="middle" className="fill-accent-foreground text-[12px] font-bold">E</text>
        </svg>
      </div>

      {/* Top navigation bar */}
      <div className="absolute top-14 left-0 right-0 px-4 pt-3 z-10">
        <Card className="p-3 rounded-2xl bg-card/95 backdrop-blur-md shadow-xl">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate("driver-home")}
              className="p-2 hover:bg-muted rounded-xl"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <Navigation className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold text-foreground">Siguiente parada</span>
              </div>
              <p className="text-sm font-bold text-foreground">Residencial del Valle</p>
              <p className="text-[10px] text-muted-foreground">1.2 km - 4 min</p>
            </div>

            <div className="flex flex-col gap-1">
              <Button 
                size="sm" 
                className={`w-10 h-10 rounded-xl p-0 ${isNavigating ? "bg-primary" : "bg-muted"}`}
                onClick={() => setIsNavigating(!isNavigating)}
              >
                {isNavigating ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="absolute top-40 right-4 z-10 flex flex-col gap-2">
        <button className="w-10 h-10 bg-card/95 backdrop-blur-sm rounded-xl shadow-lg flex items-center justify-center">
          <Volume2 className="w-5 h-5 text-foreground" />
        </button>
        <button className="w-10 h-10 bg-destructive rounded-xl shadow-lg flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-destructive-foreground" />
        </button>
      </div>

      {/* Bottom sheet */}
      <div className={`absolute bottom-0 left-0 right-0 z-10 transition-all duration-300 ${isExpanded ? "h-[55%]" : "h-auto"}`}>
        <Card className="h-full rounded-t-3xl bg-card/98 backdrop-blur-md shadow-2xl border-t border-border overflow-hidden">
          <button 
            className="w-full py-3 flex justify-center"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="w-10 h-1 bg-muted-foreground/30 rounded-full" />
          </button>

          <div className="px-4 pb-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">Ruta Zona Norte</p>
                  <p className="text-[10px] text-muted-foreground">2 de 5 paradas completadas</p>
                </div>
              </div>
              <button className="p-2 hover:bg-muted rounded-lg" onClick={() => setIsExpanded(!isExpanded)}>
                <ChevronUp className={`w-5 h-5 text-muted-foreground transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </button>
            </div>

            <div className="h-2 bg-muted rounded-full overflow-hidden mb-3">
              <div className="h-full w-2/5 bg-gradient-to-r from-green-500 to-primary rounded-full" />
            </div>

            <Card className="p-3 rounded-xl bg-primary/5 border-primary/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">3</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">Ana Lopez</p>
                    <p className="text-[10px] text-muted-foreground">Residencial del Valle</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-primary" />
                      <span className="text-[10px] text-primary font-medium">Llegando en 4 min</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button className="p-2.5 bg-muted rounded-xl">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                  </button>
                  <Button size="sm" className="h-10 px-4 rounded-xl bg-green-500 hover:bg-green-600 text-white">
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    Recoger
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {isExpanded && (
            <div className="px-4 pb-4 overflow-y-auto max-h-[calc(100%-180px)]">
              <p className="text-xs font-semibold text-muted-foreground mb-2">TODAS LAS PARADAS</p>
              <div className="space-y-2">
                {stops.map((stop, index) => (
                  <div 
                    key={index} 
                    className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                      stop.status === "current" 
                        ? "bg-primary/10 border border-primary/30" 
                        : "bg-muted/30"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      stop.status === "completed" 
                        ? "bg-green-500 text-white" 
                        : stop.status === "current"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}>
                      {stop.status === "completed" ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
                    </div>
                    <div className="flex-1">
                      <p className={`text-xs font-medium ${stop.status === "pending" ? "text-muted-foreground" : "text-foreground"}`}>
                        {stop.name}
                      </p>
                      {stop.student && (
                        <p className="text-[10px] text-muted-foreground">{stop.student}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className={`text-[10px] font-medium ${stop.status === "current" ? "text-primary" : "text-muted-foreground"}`}>
                        {stop.time}
                      </p>
                      {stop.status === "completed" && (
                        <Badge className="bg-green-500/20 text-green-600 border-0 text-[8px]">Listo</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
