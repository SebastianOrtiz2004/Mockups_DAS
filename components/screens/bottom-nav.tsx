"use client"

import { Bus, MapPin, CreditCard, User, Users, DollarSign } from "lucide-react"
import { useNavigation, ScreenType } from "./navigation-context"

export function BottomNav() {
  const { currentScreen, profile, navigate } = useNavigation()

  const parentItems: { id: ScreenType; icon: React.ReactNode; label: string }[] = [
    { id: "parent-home", icon: <Bus className="w-5 h-5" />, label: "Inicio" },
    { id: "parent-routes", icon: <MapPin className="w-5 h-5" />, label: "Rutas" },
    { id: "parent-payments", icon: <CreditCard className="w-5 h-5" />, label: "Pagos" },
    { id: "parent-profile", icon: <User className="w-5 h-5" />, label: "Perfil" },
  ]

  const driverItems: { id: ScreenType; icon: React.ReactNode; label: string }[] = [
    { id: "driver-home", icon: <Bus className="w-5 h-5" />, label: "Inicio" },
    { id: "driver-passengers", icon: <Users className="w-5 h-5" />, label: "Pasajeros" },
    { id: "driver-earnings", icon: <DollarSign className="w-5 h-5" />, label: "Ingresos" },
    { id: "driver-profile", icon: <User className="w-5 h-5" />, label: "Perfil" },
  ]

  const items = profile === "parent" ? parentItems : driverItems

  // Determine active tab based on current screen
  const getActiveTab = () => {
    if (profile === "parent") {
      if (currentScreen.includes("route") || currentScreen === "parent-routes" || currentScreen === "parent-search" || currentScreen === "request-join") {
        return "parent-routes"
      }
      if (currentScreen === "parent-payments") return "parent-payments"
      if (currentScreen === "parent-profile") return "parent-profile"
      return "parent-home"
    } else {
      if (currentScreen === "driver-passengers" || currentScreen === "driver-checklist") return "driver-passengers"
      if (currentScreen === "driver-earnings") return "driver-earnings"
      if (currentScreen === "driver-profile") return "driver-profile"
      return "driver-home"
    }
  }

  const activeTab = getActiveTab()

  return (
    <div className="sticky bottom-[-1px] left-0 right-0 z-50 bg-card border-t border-border rounded-t-[1.75rem] mt-auto">
      <div className="flex items-center justify-around px-2 pt-2 pb-5">
        {items.map((item) => {
          const isActive = item.id === activeTab
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className="flex flex-col items-center gap-1 p-2 rounded-xl transition-all relative min-w-[60px]"
            >
              {isActive && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full" />
              )}
              <div className={isActive ? "text-primary" : "text-muted-foreground"}>
                {item.icon}
              </div>
              <span className={`text-[10px] font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
