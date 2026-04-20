"use client"

import { useEffect, useState } from "react"
import { TopNavigation } from "@/components/top-navigation"
import { StatsCards } from "@/components/stats-cards"
import { OceanParametersChart } from "@/components/charts/ocean-parameters-chart"
import { FishDistributionChart } from "@/components/charts/fish-distribution-chart"
import { BiodiversityChart } from "@/components/charts/biodiversity-chart"
import { RealTimeAlerts } from "@/components/real-time-alerts"
import { PredictiveAnalytics } from "@/components/predictive-analytics"
import { QuickActions } from "@/components/quick-actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface OceanData {
  date: string
  temperature: number
  salinity: number
  chlorophyll: number
}

interface FishData {
  species: string
  abundance: number
  region: string
}

interface BiodiversityData {
  pelagic: number
  benthic: number
  crustaceans: number
  others: number
}

interface AIPrediction {
  id: number
  type: string
  species: string
  confidence: number
  timestamp: string
}

export default function DashboardPage() {
  const [oceanData, setOceanData] = useState<OceanData[]>([])
  const [fishData, setFishData] = useState<FishData[]>([])
  const [biodiversityData, setBiodiversityData] = useState<BiodiversityData | null>(null)
  const [aiPredictions, setAIPredictions] = useState<AIPrediction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [oceanRes, fishRes, biodiversityRes, aiRes] = await Promise.all([
          fetch("/api/ocean-data"),
          fetch("/api/fish-data"),
          fetch("/api/biodiversity-data"),
          fetch("/api/ai-predictions"),
        ])

        const [oceanResult, fishResult, biodiversityResult, aiResult] = await Promise.all([
          oceanRes.json(),
          fishRes.json(),
          biodiversityRes.json(),
          aiRes.json(),
        ])

        if (oceanResult.success) setOceanData(oceanResult.data)
        if (fishResult.success) setFishData(fishResult.data)
        if (biodiversityResult.success) setBiodiversityData(biodiversityResult.data)
        if (aiResult.success) setAIPredictions(aiResult.data)
      } catch (error) {
        console.error("Failed to fetch data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Calculate stats from data
  const avgTemperature =
    oceanData.length > 0
      ? Math.round((oceanData.reduce((sum, d) => sum + d.temperature, 0) / oceanData.length) * 10) / 10
      : 21.3

  const avgSalinity =
    oceanData.length > 0
      ? Math.round((oceanData.reduce((sum, d) => sum + d.salinity, 0) / oceanData.length) * 10) / 10
      : 35.2

  const speciesCount = fishData.reduce((sum, d) => sum + d.abundance, 0) || 1247

  const biodiversityIndex = biodiversityData
    ? Math.round(
        ((biodiversityData.pelagic +
          biodiversityData.benthic +
          biodiversityData.crustaceans +
          biodiversityData.others) /
          50) *
          10,
      ) / 10
    : 8.7

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading marine data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">🌊</span>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-teal-600 to-green-600 bg-clip-text text-transparent mb-1">
                  JalDarpan
                </h1>
                <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full mx-auto"></div>
              </div>
            </div>
            <p className="text-lg font-medium mb-2 text-sidebar-ring mt-0.5 shadow-xl">Reflecting True Ecosystem Health</p>
            <p className="text-sm max-w-2xl mx-auto text-popover-foreground shadow-none">
              Real-time marine biodiversity and ocean parameter monitoring. 
            </p>
          </div>

          <div className="space-y-8">
            {/* Stats Cards */}
            <StatsCards
              avgTemperature={avgTemperature}
              avgSalinity={avgSalinity}
              speciesCount={speciesCount}
              biodiversityIndex={biodiversityIndex}
            />

            {/* Top Priority Section - Alerts and Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RealTimeAlerts />
              </div>
              <div>
                <QuickActions />
              </div>
            </div>

            {/* Main Analytics Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <OceanParametersChart data={oceanData} />
                  <FishDistributionChart data={fishData} />
                </div>
              </div>
              <div>
                <PredictiveAnalytics />
              </div>
            </div>

            {/* Secondary Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {biodiversityData && <BiodiversityChart data={biodiversityData} />}

              {/* Recent AI Predictions Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent AI Predictions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiPredictions.map((prediction) => (
                      <div
                        key={prediction.id}
                        className="flex items-center justify-between p-4 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors"
                      >
                        <div>
                          <p className="font-medium text-foreground">
                            {prediction.type === "otolith_classification"
                              ? "Otolith Classification"
                              : "DNA Sequence Match"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {prediction.species} - {Math.round(prediction.confidence * 100)}% confidence
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(prediction.timestamp).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
