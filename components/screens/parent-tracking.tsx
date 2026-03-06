"use client"

import { ChevronLeft, Phone, MessageCircle, AlertTriangle, Bus, Clock, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function ParentTrackingScreen() {
  const { navigate } = useNavigation()

  return (
    <div className="min-h-full bg-background flex flex-col pb-20">
      {/* Header */}
      <div className="pt-14 px-4 pb-3 bg-card border-b border-border">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("parent-home")}
            className="p-1.5 -ml-1 rounded-full hover:bg-muted"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="font-semibold text-foreground text-sm">Seguimiento en vivo</h1>
            <p className="text-xs text-muted-foreground">Sofia Garcia</p>
          </div>
          <Badge className="bg-green-500/20 text-green-600 border-0 gap-1 text-[10px] px-2 py-0.5">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            EN VIVO
          </Badge>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative bg-muted min-h-[180px]">
        <div className="absolute inset-0 bg-[#E9E5DC]">
          {/* Uber-style Map Background */}
          <svg className="w-full h-full object-cover" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
            {/* Parks / green areas */}
            <path d="M-50 0 L150 0 L180 80 L80 150 Z" fill="#D1E3D4" />
            <path d="M300 150 L450 120 L450 350 L250 350 Z" fill="#D1E3D4" />

            {/* Minor Roads */}
            <path d="M0 50 L400 150 M0 100 L400 200 M50 0 L150 300 M250 0 L150 300" stroke="#FFFFFF" strokeWidth="6" fill="none" />
            <path d="M0 150 L400 250 M100 0 L250 300 M350 0 L250 300" stroke="#FFFFFF" strokeWidth="8" fill="none" />

            {/* Major Roads (Arterials) */}
            <path d="M-50 200 Q 150 250 450 150" stroke="#FFFFFF" strokeWidth="16" fill="none" />
            <path d="M150 -50 Q 200 150 180 350" stroke="#FFFFFF" strokeWidth="14" fill="none" />
            <path d="M350 -50 Q 300 150 350 350" stroke="#FFFFFF" strokeWidth="14" fill="none" />

            {/* The Route Line */}
            <path
              d="M 100 250 Q 150 200 180 150 T 260 80 T 320 60"
              stroke="#000000"
              strokeWidth="5"
              strokeDasharray="6 6"
              fill="none"
            />

            {/* School / Destination pin */}
            <g transform="translate(320, 60)">
              <circle cx="0" cy="0" r="8" fill="#000000" />
              <rect x="-3" y="-3" width="6" height="6" fill="#FFFFFF" />
            </g>
            <text x="320" y="44" textAnchor="middle" className="fill-black font-bold text-[10px]">Colegio</text>

            {/* Home / Start location */}
            <circle cx="100" cy="250" r="6" fill="#555555" />
            <text x="100" y="270" textAnchor="middle" className="fill-gray-600 font-bold text-[10px]">Casa</text>

            {/* Vehicle Active Location (Car/Bus icon) */}
            <g transform="translate(180, 150) rotate(45)">
              <rect x="-10" y="-16" width="20" height="32" rx="4" fill="#000000" opacity="0.15" />
              <rect x="-8" y="-14" width="16" height="28" rx="4" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
              <rect x="-5" y="-9" width="10" height="6" rx="1" fill="#000000" />
              <rect x="-5" y="-1" width="10" height="10" rx="1" fill="#000000" />
            </g>
            <circle cx="180" cy="150" r="24" fill="#000000" opacity="0.1" className="animate-pulse" />
          </svg>
        </div>

        {/* ETA overlay */}
        <div className="absolute top-3 left-3 right-3">
          <Card className="bg-card/95 backdrop-blur p-2.5 rounded-xl shadow-md border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">Tiempo estimado</p>
                  <p className="text-base font-bold text-foreground">8 min</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground">Distancia</p>
                <p className="text-sm font-semibold text-foreground">2.3 km</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Driver Info */}
      <div className="bg-card rounded-t-2xl -mt-4 relative z-10 border-t border-border">
        <div className="w-10 h-1 bg-border rounded-full mx-auto mt-2 mb-3" />

        <div className="px-4 pb-4">
          <Card className="p-3 rounded-xl mb-3 border border-border">
            <div className="flex items-center gap-2.5 mb-2">
              <Avatar className="w-10 h-10 border-2 border-primary">
                <AvatarFallback className="bg-primary/20 text-primary text-sm font-semibold">RM</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground text-sm">Roberto Mendez</h3>
                <p className="text-xs text-muted-foreground">Toyota Hiace - ABC-123</p>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className={`w-3 h-3 ${i <= 4 ? "text-amber-400" : "text-muted"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">4.9</span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button className="w-9 h-9 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-green-600" />
                </button>
                <button className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-primary" />
                </button>
              </div>
            </div>
          </Card>

          {/* Stops */}
          <div className="mb-3">
            <h3 className="text-xs font-medium text-foreground mb-2">Proximas paradas</h3>
            <div className="space-y-1">
              <RouteStop
                icon={<Bus className="w-3.5 h-3.5" />}
                title="Av. Principal #456"
                subtitle="Recogiendo a Sofia"
                time="8:15"
                active
              />
              <RouteStop
                icon={<MapPin className="w-3.5 h-3.5" />}
                title="Calle Los Pinos #789"
                subtitle="2 estudiantes"
                time="8:22"
              />
              <RouteStop
                icon={<MapPin className="w-3.5 h-3.5" />}
                title="Colegio San Ignacio"
                subtitle="Destino final"
                time="8:35"
                isLast
              />
            </div>
          </div>

          <button className="w-full bg-destructive/10 text-destructive py-2.5 rounded-xl flex items-center justify-center gap-2 font-medium text-sm hover:bg-destructive/20 transition-colors">
            <AlertTriangle className="w-4 h-4" />
            Reportar emergencia
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

function RouteStop({
  icon,
  title,
  subtitle,
  time,
  active = false,
  isLast = false
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  time: string
  active?: boolean
  isLast?: boolean
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="flex flex-col items-center">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}>
          {icon}
        </div>
        {!isLast && <div className="w-0.5 h-5 bg-border mt-0.5" />}
      </div>
      <div className="flex-1 pb-1">
        <div className="flex items-center justify-between">
          <h4 className={`text-xs font-medium ${active ? "text-foreground" : "text-muted-foreground"}`}>{title}</h4>
          <span className="text-[10px] text-muted-foreground">{time} AM</span>
        </div>
        <p className="text-[10px] text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  )
}
