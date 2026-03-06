"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type ScreenType = 
  | "parent-home" 
  | "parent-routes" 
  | "parent-payments" 
  | "parent-profile"
  | "parent-tracking"
  | "parent-search"
  | "route-detail"
  | "request-join"
  | "driver-home" 
  | "driver-passengers"
  | "driver-earnings"
  | "driver-profile"
  | "driver-checklist"
  | "driver-routes"
  | "route-map"

interface NavigationContextType {
  currentScreen: ScreenType
  profile: "parent" | "driver"
  navigate: (screen: ScreenType) => void
  setProfile: (profile: "parent" | "driver") => void
}

const NavigationContext = createContext<NavigationContextType | null>(null)

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (!context) {
    throw new Error("useNavigation must be used within NavigationProvider")
  }
  return context
}

export function NavigationProvider({ children, initialScreen, initialProfile }: { 
  children: ReactNode
  initialScreen: ScreenType
  initialProfile: "parent" | "driver"
}) {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(initialScreen)
  const [profile, setProfileState] = useState<"parent" | "driver">(initialProfile)

  const navigate = (screen: ScreenType) => {
    setCurrentScreen(screen)
  }

  const setProfile = (newProfile: "parent" | "driver") => {
    setProfileState(newProfile)
    setCurrentScreen(newProfile === "parent" ? "parent-home" : "driver-home")
  }

  return (
    <NavigationContext.Provider value={{ currentScreen, profile, navigate, setProfile }}>
      {children}
    </NavigationContext.Provider>
  )
}

export type { ScreenType }
