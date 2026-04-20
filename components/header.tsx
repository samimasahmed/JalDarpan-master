"use client"

import { Button } from "@/components/ui/button"
import { Bell, Settings, User } from "lucide-react"

export function Header() {
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">🌊</span>
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
            JalDarpan
          </h2>
        </div>
        <div className="ml-4 px-3 py-1 rounded-md bg-gradient-to-r from-orange-500 via-white to-green-600 border border-gray-200 shadow-sm">
          <span className="text-sm font-medium text-gray-800 drop-shadow-sm">Reflecting True Ecosystem Health</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Bell className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <Settings className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <User className="w-5 h-5" />
        </Button>
      </div>
    </header>
  )
}
