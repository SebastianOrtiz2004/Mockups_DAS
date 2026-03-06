"use client"

import { User, Bell, Shield, CreditCard, HelpCircle, LogOut, ChevronRight, Moon, Globe, FileText, Star, Phone } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"

export function ParentProfileScreen() {
  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Profile Header */}
      <div className="px-4 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <Avatar className="w-16 h-16 border-2 border-primary">
            <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">MG</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">Maria Garcia</h1>
            <p className="text-muted-foreground text-xs">maria.garcia@email.com</p>
            <div className="flex items-center gap-1 mt-1">
              <Badge className="bg-accent/10 text-accent border-0 text-[10px] px-2 py-0.5">
                <Star className="w-3 h-3 mr-1 fill-current" />
                Cliente verificado
              </Badge>
            </div>
          </div>
          <button className="p-2 rounded-full bg-card border border-border">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Stats */}
        <Card className="p-3 rounded-xl border border-border">
          <div className="grid grid-cols-3 divide-x divide-border">
            <div className="text-center px-2">
              <p className="text-lg font-bold text-foreground">2</p>
              <p className="text-[10px] text-muted-foreground">Hijos</p>
            </div>
            <div className="text-center px-2">
              <p className="text-lg font-bold text-foreground">14</p>
              <p className="text-[10px] text-muted-foreground">Meses activo</p>
            </div>
            <div className="text-center px-2">
              <p className="text-lg font-bold text-foreground">$1.4k USD</p>
              <p className="text-[10px] text-muted-foreground">Total pagado</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Menu Sections */}
      <div className="px-4 space-y-4">
        {/* Account Section */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 px-1">Cuenta</h2>
          <Card className="rounded-xl border border-border overflow-hidden">
            <MenuItem icon={<User className="w-4 h-4" />} label="Informacion personal" />
            <MenuItem icon={<Shield className="w-4 h-4" />} label="Seguridad y privacidad" />
            <MenuItem icon={<CreditCard className="w-4 h-4" />} label="Metodos de pago" />
            <MenuItem icon={<Bell className="w-4 h-4" />} label="Notificaciones" badge="3" isLast />
          </Card>
        </div>

        {/* Preferences Section */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 px-1">Preferencias</h2>
          <Card className="rounded-xl border border-border overflow-hidden">
            <MenuItem icon={<Moon className="w-4 h-4" />} label="Tema oscuro" toggle />
            <MenuItem icon={<Globe className="w-4 h-4" />} label="Idioma" value="Espanol" isLast />
          </Card>
        </div>

        {/* Support Section */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 px-1">Soporte</h2>
          <Card className="rounded-xl border border-border overflow-hidden">
            <MenuItem icon={<HelpCircle className="w-4 h-4" />} label="Centro de ayuda" />
            <MenuItem icon={<Phone className="w-4 h-4" />} label="Contactar soporte" />
            <MenuItem icon={<FileText className="w-4 h-4" />} label="Terminos y condiciones" />
            <MenuItem icon={<Star className="w-4 h-4" />} label="Calificar la app" isLast />
          </Card>
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-destructive/10 text-destructive font-medium text-sm">
          <LogOut className="w-4 h-4" />
          Cerrar sesion
        </button>

        <p className="text-center text-[10px] text-muted-foreground pb-4">
          RutaSegura v1.0.0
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
  toggle,
  isLast
}: {
  icon: React.ReactNode
  label: string
  value?: string
  badge?: string
  toggle?: boolean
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
      {toggle && (
        <div className="w-10 h-6 bg-primary rounded-full flex items-center px-0.5">
          <div className="w-5 h-5 bg-primary-foreground rounded-full ml-auto" />
        </div>
      )}
      {!toggle && !badge && !value && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
    </button>
  )
}
