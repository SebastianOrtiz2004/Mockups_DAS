"use client"

import { User, Bell, Shield, CreditCard, HelpCircle, LogOut, ChevronRight, Moon, Globe, FileText, Star, Phone, Car, Award, CheckCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"

export function DriverProfileScreen() {
  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Profile Header */}
      <div className="px-4 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <Avatar className="w-16 h-16 border-2 border-primary">
            <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">RM</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">Roberto Mendez</h1>
            <p className="text-muted-foreground text-xs">roberto.mendez@email.com</p>
            <div className="flex items-center gap-1 mt-1">
              <Badge className="bg-primary/10 text-primary border-0 text-[10px] px-2 py-0.5">
                <CheckCircle className="w-3 h-3 mr-1" />
                Conductor verificado
              </Badge>
            </div>
          </div>
          <button className="p-2 rounded-full bg-card border border-border">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Rating Card */}
        <Card className="p-3 rounded-xl border border-border bg-gradient-to-r from-amber-500/10 to-transparent">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className={`w-5 h-5 ${i <= 4 ? "text-amber-500 fill-amber-500" : "text-amber-500/30"}`} />
              ))}
            </div>
            <div className="flex-1">
              <p className="text-lg font-bold text-foreground">4.9</p>
              <p className="text-[10px] text-muted-foreground">156 resenas</p>
            </div>
            <button className="text-primary text-xs font-medium">Ver todas</button>
          </div>
        </Card>
      </div>

      {/* Stats */}
      <div className="px-4 mb-4">
        <Card className="p-3 rounded-xl border border-border">
          <div className="grid grid-cols-3 divide-x divide-border">
            <div className="text-center px-2">
              <p className="text-lg font-bold text-foreground">3</p>
              <p className="text-[10px] text-muted-foreground">Rutas activas</p>
            </div>
            <div className="text-center px-2">
              <p className="text-lg font-bold text-foreground">18</p>
              <p className="text-[10px] text-muted-foreground">Estudiantes</p>
            </div>
            <div className="text-center px-2">
              <p className="text-lg font-bold text-foreground">2 anos</p>
              <p className="text-[10px] text-muted-foreground">Experiencia</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Menu Sections */}
      <div className="px-4 space-y-4">
        {/* Vehicle Section */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 px-1">Vehiculo</h2>
          <Card className="rounded-xl border border-border overflow-hidden">
            <MenuItem icon={<Car className="w-4 h-4" />} label="Info del vehiculo" value="Ford Transit" />
            <MenuItem icon={<FileText className="w-4 h-4" />} label="Documentos" badge="1" />
            <MenuItem icon={<Shield className="w-4 h-4" />} label="Seguro vigente" value="Activo" isLast />
          </Card>
        </div>

        {/* Account Section */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 px-1">Cuenta</h2>
          <Card className="rounded-xl border border-border overflow-hidden">
            <MenuItem icon={<User className="w-4 h-4" />} label="Informacion personal" />
            <MenuItem icon={<CreditCard className="w-4 h-4" />} label="Datos bancarios" />
            <MenuItem icon={<Bell className="w-4 h-4" />} label="Notificaciones" badge="5" isLast />
          </Card>
        </div>

        {/* Support Section */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 px-1">Soporte</h2>
          <Card className="rounded-xl border border-border overflow-hidden">
            <MenuItem icon={<HelpCircle className="w-4 h-4" />} label="Centro de ayuda" />
            <MenuItem icon={<Phone className="w-4 h-4" />} label="Contactar soporte" />
            <MenuItem icon={<Award className="w-4 h-4" />} label="Programa de bonos" isLast />
          </Card>
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-destructive/10 text-destructive font-medium text-sm">
          <LogOut className="w-4 h-4" />
          Cerrar sesion
        </button>

        <p className="text-center text-[10px] text-muted-foreground pb-4">
          RutaSegura Conductor v1.0.0
        </p>
      </div>

      <BottomNav />
    </div>
  )
}

function MenuItem({ 
  icon, 
  label, 
  value, 
  badge, 
  isLast 
}: { 
  icon: React.ReactNode
  label: string
  value?: string
  badge?: string
  isLast?: boolean 
}) {
  return (
    <button className={`w-full flex items-center gap-3 p-3 hover:bg-muted transition-colors ${!isLast ? "border-b border-border" : ""}`}>
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
      <span className="flex-1 text-sm font-medium text-foreground text-left">{label}</span>
      {badge && (
        <Badge className="bg-destructive text-destructive-foreground border-0 text-[10px] px-1.5 py-0.5 min-w-[20px]">
          {badge}
        </Badge>
      )}
      {value && <span className="text-xs text-muted-foreground">{value}</span>}
      {!badge && !value && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
    </button>
  )
}
