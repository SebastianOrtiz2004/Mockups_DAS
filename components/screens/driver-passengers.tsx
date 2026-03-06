"use client"

import { useState } from "react"
import { Users, Search, Phone, MessageCircle, ChevronDown, CheckCircle, XCircle, Clock, MapPin, Filter } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./bottom-nav"
import { useNavigation } from "./navigation-context"

type StudentStatus = "pending" | "picked" | "absent"

interface Student {
  id: string
  name: string
  school: string
  parent: string
  phone: string
  address: string
  time: string
  status: StudentStatus
}

const initialStudents: Student[] = [
  { id: "1", name: "Sofia Garcia", school: "Colegio San Ignacio", parent: "Maria Garcia", phone: "+52 55 1234 5678", address: "Av. Reforma 234", time: "6:45 AM", status: "pending" },
  { id: "2", name: "Diego Garcia", school: "Colegio San Ignacio", parent: "Maria Garcia", phone: "+52 55 1234 5678", address: "Av. Reforma 234", time: "6:45 AM", status: "pending" },
  { id: "3", name: "Valentina Lopez", school: "Colegio San Ignacio", parent: "Carlos Lopez", phone: "+52 55 8765 4321", address: "Calle Juarez 567", time: "6:55 AM", status: "pending" },
  { id: "4", name: "Mateo Martinez", school: "Colegio San Ignacio", parent: "Ana Martinez", phone: "+52 55 2468 1357", address: "Blvd. Centro 89", time: "7:05 AM", status: "pending" },
  { id: "5", name: "Isabella Hernandez", school: "Colegio San Ignacio", parent: "Luis Hernandez", phone: "+52 55 1357 2468", address: "Calle Norte 123", time: "7:10 AM", status: "pending" },
]

export function DriverPassengersScreen() {
  const { navigate } = useNavigation()
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [filter, setFilter] = useState<"all" | "pending" | "picked" | "absent">("all")

  const updateStatus = (id: string, status: StudentStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s))
  }

  const filteredStudents = students.filter(s => filter === "all" || s.status === filter)
  const counts = {
    pending: students.filter(s => s.status === "pending").length,
    picked: students.filter(s => s.status === "picked").length,
    absent: students.filter(s => s.status === "absent").length,
  }

  return (
    <div className="min-h-full bg-background pt-14 pb-24">
      {/* Header */}
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-xl font-bold text-foreground">Pasajeros</h1>
          <Badge className="bg-primary/10 text-primary border-0">Ruta Manana</Badge>
        </div>
        <p className="text-muted-foreground text-xs">Lunes, 3 de Marzo 2026</p>
      </div>

      {/* Stats */}
      <div className="px-4 mb-3">
        <div className="grid grid-cols-3 gap-2">
          <button 
            onClick={() => setFilter(filter === "pending" ? "all" : "pending")}
            className={`p-2.5 rounded-xl border transition-colors ${filter === "pending" ? "border-amber-500 bg-amber-500/10" : "border-border bg-card"}`}
          >
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Clock className="w-4 h-4 text-amber-500" />
              <span className="text-lg font-bold text-foreground">{counts.pending}</span>
            </div>
            <p className="text-[10px] text-muted-foreground">Pendientes</p>
          </button>
          <button 
            onClick={() => setFilter(filter === "picked" ? "all" : "picked")}
            className={`p-2.5 rounded-xl border transition-colors ${filter === "picked" ? "border-green-500 bg-green-500/10" : "border-border bg-card"}`}
          >
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-lg font-bold text-foreground">{counts.picked}</span>
            </div>
            <p className="text-[10px] text-muted-foreground">Recogidos</p>
          </button>
          <button 
            onClick={() => setFilter(filter === "absent" ? "all" : "absent")}
            className={`p-2.5 rounded-xl border transition-colors ${filter === "absent" ? "border-destructive bg-destructive/10" : "border-border bg-card"}`}
          >
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <XCircle className="w-4 h-4 text-destructive" />
              <span className="text-lg font-bold text-foreground">{counts.absent}</span>
            </div>
            <p className="text-[10px] text-muted-foreground">Ausentes</p>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 mb-3">
        <div className="flex items-center gap-2 bg-card rounded-xl px-3 py-2.5 border border-border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Buscar estudiante..." 
            className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground text-foreground"
          />
        </div>
      </div>

      {/* Student List */}
      <div className="px-4">
        <div className="space-y-2">
          {filteredStudents.map((student) => (
            <StudentCard 
              key={student.id} 
              student={student} 
              onPick={() => updateStatus(student.id, "picked")}
              onAbsent={() => updateStatus(student.id, "absent")}
              onReset={() => updateStatus(student.id, "pending")}
            />
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No hay estudiantes en esta categoria</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

function StudentCard({ 
  student, 
  onPick, 
  onAbsent,
  onReset
}: { 
  student: Student
  onPick: () => void
  onAbsent: () => void
  onReset: () => void
}) {
  const statusConfig = {
    pending: { bg: "bg-amber-500/10", border: "border-amber-500/30", icon: <Clock className="w-4 h-4 text-amber-500" /> },
    picked: { bg: "bg-green-500/10", border: "border-green-500/30", icon: <CheckCircle className="w-4 h-4 text-green-500" /> },
    absent: { bg: "bg-destructive/10", border: "border-destructive/30", icon: <XCircle className="w-4 h-4 text-destructive" /> },
  }
  const config = statusConfig[student.status]

  return (
    <Card className={`p-3 rounded-xl border ${config.border} ${config.bg}`}>
      <div className="flex items-start gap-3 mb-3">
        <Avatar className="w-11 h-11 border border-border">
          <AvatarFallback className="bg-card text-foreground text-sm font-semibold">
            {student.name.split(" ").map(n => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground text-sm">{student.name}</h3>
            {config.icon}
          </div>
          <p className="text-muted-foreground text-[10px] mb-1">{student.parent}</p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {student.address}
            </span>
            <span className="text-[10px] text-foreground font-medium">{student.time}</span>
          </div>
        </div>
      </div>

      {student.status === "pending" ? (
        <div className="flex gap-2">
          <button 
            onClick={onPick}
            className="flex-1 py-2.5 rounded-xl bg-green-500 text-white font-medium text-sm flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            Recoger
          </button>
          <button 
            onClick={onAbsent}
            className="flex-1 py-2.5 rounded-xl bg-card border border-border text-foreground font-medium text-sm flex items-center justify-center gap-2"
          >
            <XCircle className="w-4 h-4" />
            Ausente
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <button 
            onClick={onReset}
            className="flex-1 py-2 rounded-xl bg-card border border-border text-muted-foreground font-medium text-xs"
          >
            Deshacer
          </button>
          <button className="p-2 rounded-xl bg-card border border-border">
            <Phone className="w-4 h-4 text-primary" />
          </button>
          <button className="p-2 rounded-xl bg-card border border-border">
            <MessageCircle className="w-4 h-4 text-primary" />
          </button>
        </div>
      )}
    </Card>
  )
}
