"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Thermometer, Droplets, Fish, BarChart3 } from "lucide-react"

interface StatsCardsProps {
  avgTemperature: number
  avgSalinity: number
  speciesCount: number
  biodiversityIndex: number
}

export function StatsCards({ avgTemperature, avgSalinity, speciesCount, biodiversityIndex }: StatsCardsProps) {
  const stats = [
    {
      title: "Avg Temperature",
      value: `${avgTemperature}°C`,
      icon: Thermometer,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      title: "Avg Salinity",
      value: `${avgSalinity} PSU`,
      icon: Droplets,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "Species Count",
      value: speciesCount.toLocaleString(),
      icon: Fish,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Biodiversity Index",
      value: biodiversityIndex.toString(),
      icon: BarChart3,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
