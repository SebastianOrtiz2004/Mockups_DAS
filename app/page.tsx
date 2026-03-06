"use client"

import { useState, useEffect } from "react"
import { NavigationProvider, ScreenType } from "@/components/screens/navigation-context"
import { ParentHomeScreen } from "@/components/screens/parent-home"
import { ParentTrackingScreen } from "@/components/screens/parent-tracking"
import { ParentRoutesScreen } from "@/components/screens/parent-routes"
import { ParentSearchScreen } from "@/components/screens/parent-search"
import { ParentPaymentsScreen } from "@/components/screens/parent-payments"
import { ParentProfileScreen } from "@/components/screens/parent-profile"
import { RouteDetailScreen } from "@/components/screens/route-detail"
import { RequestJoinScreen } from "@/components/screens/request-join"
import { DriverHomeScreen } from "@/components/screens/driver-home"
import { DriverPassengersScreen } from "@/components/screens/driver-passengers"
import { DriverEarningsScreen } from "@/components/screens/driver-earnings"
import { DriverProfileScreen } from "@/components/screens/driver-profile"
import { DriverRoutesScreen } from "@/components/screens/driver-routes"
import { RouteMapScreen } from "@/components/screens/route-map"
import { Bus, Users } from "lucide-react"

function ScreenRenderer({ screen }: { screen: ScreenType }) {
  switch (screen) {
    case "parent-home":
      return <ParentHomeScreen />
    case "parent-tracking":
      return <ParentTrackingScreen />
    case "parent-routes":
      return <ParentRoutesScreen />
    case "parent-search":
      return <ParentSearchScreen />
    case "parent-payments":
      return <ParentPaymentsScreen />
    case "parent-profile":
      return <ParentProfileScreen />
    case "route-detail":
      return <RouteDetailScreen />
    case "request-join":
      return <RequestJoinScreen />
    case "driver-home":
      return <DriverHomeScreen />
    case "driver-passengers":
      return <DriverPassengersScreen />
    case "driver-earnings":
      return <DriverEarningsScreen />
    case "driver-profile":
      return <DriverProfileScreen />
    case "driver-routes":
      return <DriverRoutesScreen />
    case "route-map":
      return <RouteMapScreen />
    case "driver-checklist":
      return <DriverPassengersScreen />
    default:
      return <ParentHomeScreen />
  }
}

function PhoneContent({ profile }: { profile: "parent" | "driver" }) {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(
    profile === "parent" ? "parent-home" : "driver-home"
  )

  return (
    <NavigationProvider
      initialScreen={currentScreen}
      initialProfile={profile}
    >
      <PhoneInner />
    </NavigationProvider>
  )
}

function PhoneInner() {
  return <PhoneScreens />
}

function PhoneScreens() {
  const { useNavigation } = require("@/components/screens/navigation-context")
  const { currentScreen } = useNavigation()

  return <ScreenRenderer screen={currentScreen} />
}

export default function MockupShowcase() {
  const [activeProfile, setActiveProfile] = useState<"parent" | "driver">("parent")
  const [key, setKey] = useState(0)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const calculateScale = () => {
      // Use 90% of window height to let the phone be as large as possible with safe margins
      const availableHeight = window.innerHeight * 0.90;
      // Allow width to stretch more freely, only constrain if extremely narrow
      const availableWidth = window.innerWidth > 1024 ? window.innerWidth * 0.5 : window.innerWidth - 48;

      const heightScale = availableHeight / 680;
      const widthScale = availableWidth / 320;

      // Allow it to scale up significantly up to 1.8x original size if space permits
      setScale(Math.max(0.4, Math.min(1.8, heightScale, widthScale)));
    };

    calculateScale();
    window.addEventListener("resize", calculateScale);

    return () => window.removeEventListener("resize", calculateScale);
  }, []);

  const handleProfileChange = (profile: "parent" | "driver") => {
    setActiveProfile(profile)
    setKey(prev => prev + 1)
  }

  return (
    <main className="h-screen w-full bg-[#0a0a0f] flex items-center justify-center p-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-12 lg:gap-24 h-full">
        {/* Left Column: Branding and Controls */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left shrink-0">
          {/* Header branding */}
          <div className="mb-8">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/30">
                <Bus className="w-8 h-8 text-primary-foreground" />
              </div>
              <span className="text-4xl lg:text-5xl font-bold text-white tracking-tight">RutaSegura</span>
            </div>
            <p className="text-white/40 text-sm lg:text-base pl-2">Plataforma de Transporte Escolar</p>
          </div>

          {/* Profile Toggle */}
          <div className="mb-8">
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3 pl-2">Vista del usuario</p>
            <div className="bg-white/5 backdrop-blur-sm rounded-full p-1.5 flex border border-white/10 w-fit">
              <button
                onClick={() => handleProfileChange("parent")}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeProfile === "parent"
                  ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg shadow-primary/30"
                  : "text-white/60 hover:text-white/80"
                  }`}
              >
                <Users className="w-4 h-4" />
                Padres
              </button>
              <button
                onClick={() => handleProfileChange("driver")}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeProfile === "driver"
                  ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg shadow-primary/30"
                  : "text-white/60 hover:text-white/80"
                  }`}
              >
                <Bus className="w-4 h-4" />
                Choferes
              </button>
            </div>
          </div>

          {/* Footer Info Left */}
          <div className="mt-8 hidden md:block">
            <p className="text-white/30 text-[10px] uppercase font-semibold tracking-widest pl-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Prototipo Interactivo
            </p>
          </div>
        </div>

        {/* Right Column: Dynamic iPhone Frame Wrapper */}
        <div
          className="relative flex items-center justify-center h-full w-full max-w-[400px]"
          style={{ minHeight: `${680 * scale}px` }}
        >
          <div
            className="absolute"
            style={{
              width: '320px',
              height: '680px',
              transform: `scale(${scale})`,
              transformOrigin: 'center center'
            }}
          >
            {/* Glow effect */}
            <div className="absolute -inset-6 bg-gradient-to-b from-primary/20 via-primary/5 to-accent/10 rounded-[4rem] blur-2xl opacity-60 pointer-events-none" />

            {/* Phone outer frame */}
            <div className="relative w-full h-full bg-gradient-to-b from-[#2a2a32] to-[#18181c] rounded-[3.5rem] p-2.5 shadow-2xl border border-white/10">
              {/* Side buttons */}
              <div className="absolute -left-0.5 top-28 w-1 h-8 bg-[#2a2a32] rounded-l-full" />
              <div className="absolute -left-0.5 top-40 w-1 h-14 bg-[#2a2a32] rounded-l-full" />
              <div className="absolute -left-0.5 top-58 w-1 h-14 bg-[#2a2a32] rounded-l-full" />
              <div className="absolute -right-0.5 top-36 w-1 h-20 bg-[#2a2a32] rounded-r-full" />

              {/* Phone inner bezel */}
              <div className="relative w-full h-full bg-background rounded-[2.75rem] overflow-hidden">
                {/* Dynamic Island */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[90px] h-[30px] bg-[#0a0a0f] rounded-full z-[60] flex items-center justify-center px-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#1a1a22] mr-8" />
                  <div className="w-3 h-3 rounded-full bg-[#1a1a22] ring-1 ring-[#252530]" />
                </div>

                {/* Screen content */}
                <div key={key} className="relative z-10 w-full h-full overflow-y-auto overflow-x-hidden flex flex-col bg-background [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  <PhoneContent profile={activeProfile} />
                </div>

                {/* Home indicator overlay */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/20 rounded-full z-[60]" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile only Footer Info */}
        <div className="mt-4 md:hidden">
          <p className="text-white/30 text-[10px] uppercase font-semibold tracking-widest text-center">
            Prototipo Interactivo
          </p>
        </div>
      </div>
    </main>
  )
}
