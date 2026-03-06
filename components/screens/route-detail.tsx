"use client"

import { ChevronLeft, Star, Shield, MapPin, Clock, Users, Phone, MessageCircle, CreditCard, Bus, Route, CheckCircle2, Navigation } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

export function RouteDetailScreen() {
  const { navigate } = useNavigation()

  const stops = [
    { name: "Col. Las Flores", time: "6:50 AM", isPickup: true },
    { name: "Av. Principal #234", time: "6:58 AM", isPickup: true },
    { name: "Residencial del Valle", time: "7:08 AM", isPickup: true },
    { name: "Plaza Central", time: "7:18 AM", isPickup: true },
    { name: "Colegio San Ignacio", time: "7:35 AM", isPickup: false },
  ]

  return (
    <div className="min-h-full bg-black">
      {/* Map Header */}
      <div className="relative h-[45%] min-h-[300px] bg-[#E9E5DC]">
        {/* Back button */}
        <button
          onClick={() => navigate("parent-routes")}
          className="absolute top-12 left-4 z-20 w-11 h-11 flex items-center justify-center bg-white rounded-full shadow-md"
        >
          <ChevronLeft className="w-6 h-6 text-black" />
        </button>

        {/* Uber-style Map */}
        <div className="absolute inset-0 overflow-hidden">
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
            <path d="M 80 220 Q 150 250 200 180 T 260 100 T 320 80" stroke="#000000" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            {/* Route checkpoints */}
            <circle cx="80" cy="220" r="4" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
            <circle cx="155" cy="226" r="4" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
            <circle cx="200" cy="180" r="4" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
            <circle cx="260" cy="100" r="4" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />

            {/* Destination pin */}
            <g transform="translate(320, 80)">
              <circle cx="0" cy="0" r="8" fill="#000000" />
              <rect x="-3" y="-3" width="6" height="6" fill="#FFFFFF" />
            </g>

            {/* ETA floating badge on map for route */}
            <g transform="translate(260, 75)">
              <rect x="-24" y="-22" width="48" height="20" rx="10" fill="#000000" />
              <text x="0" y="-8" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">45 min</text>
              <polygon points="-4,-2 4,-2 0,2" fill="#000000" />
            </g>
          </svg>
        </div>
      </div>

      {/* Content Bottom Sheet */}
      <div className="bg-white relative z-10 -mt-6 rounded-t-[24px] shadow-[0_-8px_30px_rgba(0,0,0,0.12)] pb-28 min-h-[60%]">
        {/* Drag handle */}
        <div className="w-full flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
        </div>

        <div className="px-5">
          {/* Route Info Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-black tracking-tight leading-none mb-1">Ruta Zona Norte</h1>
              <p className="text-[13px] text-gray-500 font-medium">5 paradas • 8.5 km</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
              <Route className="w-6 h-6 text-black" />
            </div>
          </div>

          <div className="h-[1px] bg-gray-100 w-full mb-5" />

          {/* Driver Info Minimalist */}
          <div className="flex items-center gap-4 mb-5">
            <Avatar className="w-[52px] h-[52px] border border-gray-100">
              <AvatarFallback className="bg-gray-100 text-black text-lg font-bold">CR</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h2 className="font-bold text-black text-base flex items-center gap-1.5">
                Carlos
                <span className="flex items-center gap-0.5 bg-gray-100 px-1.5 py-0.5 rounded-md text-[11px] font-bold">
                  <Star className="w-3 h-3 fill-black text-black" />
                  4.9
                </span>
              </h2>
              <p className="text-[13px] text-gray-500 truncate mt-0.5">Toyota Hiace • XYZ-456</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Phone className="w-4 h-4 text-black" />
              </button>
            </div>
          </div>

          <div className="h-[1px] bg-gray-100 w-full mb-5" />

          {/* Schedule, Price, Avail */}
          <div className="space-y-5 mb-6">
            <div className="flex items-center gap-4">
              <Clock className="w-6 h-6 text-gray-400" />
              <div>
                <p className="text-[15px] font-bold text-black leading-none mb-1">6:50 - 7:35 AM</p>
                <p className="text-[13px] text-gray-500 leading-none">Lunes a Viernes</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <CreditCard className="w-6 h-6 text-gray-400" />
              <div>
                <p className="text-[15px] font-bold text-black leading-none mb-1">$110 USD / mes</p>
                <p className="text-[13px] text-gray-500 leading-none">Tarifa base por estudiante</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Users className="w-6 h-6 text-gray-400" />
              <div>
                <p className="text-[15px] font-bold text-black leading-none mb-1">3 lugares libres</p>
                <p className="text-[13px] text-gray-500 leading-none">Vehículo con 12 asientos</p>
              </div>
            </div>
          </div>

          <div className="h-[1px] bg-gray-100 w-full mb-5" />

          {/* Stops Timeline */}
          <div className="mb-6">
            <h3 className="text-[17px] font-bold text-black mb-5">Recorrido</h3>
            <div className="space-y-0">
              {stops.map((stop, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-black mt-1" />
                    {index < stops.length - 1 && (
                      <div className="w-0.5 h-10 bg-gray-200 mt-1" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-[15px] font-bold text-black leading-none mb-1">{stop.name}</p>
                    <p className="text-[13px] text-gray-500 leading-none">{stop.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-50 pb-8 mt-auto">
        <Button
          onClick={() => navigate("request-join")}
          className="w-full h-[52px] rounded-xl bg-black hover:bg-gray-800 text-white font-bold text-[15px]"
        >
          Solicitar unirse a esta ruta
        </Button>
      </div>
      <BottomNav />
    </div>
  )
}

function FeatureBadge({ label }: { label: string }) {
  return (
    <Badge variant="outline" className="text-[9px] bg-muted/50 border-border">
      <CheckCircle2 className="w-2.5 h-2.5 mr-1 text-green-500" />
      {label}
    </Badge>
  )
}
