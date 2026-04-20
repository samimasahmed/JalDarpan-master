"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Share2, FileText, Settings, RefreshCw, AlertCircle } from "lucide-react"
import { useState } from "react"

export function QuickActions() {
  const [isExporting, setIsExporting] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleExportData = async () => {
    setIsExporting(true)
    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsExporting(false)
    // In a real app, this would trigger a download
    console.log("Exporting marine data...")
  }

  const handleGenerateReport = async () => {
    setIsGenerating(true)
    // Simulate report generation
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsGenerating(false)
    // In a real app, this would generate a PDF report
    console.log("Generating comprehensive marine report...")
    window.open("/api/generate-report", "_blank")
  }

  const handleShareDashboard = () => {
    // In a real app, this would create a shareable link
    navigator.clipboard.writeText(window.location.href)
    console.log("Dashboard link copied to clipboard!")
  }

  const handleRefreshData = async () => {
    setIsRefreshing(true)
    // Simulate data refresh
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsRefreshing(false)
    window.location.reload()
  }

  const handleSetAlerts = () => {
    // In a real app, this would open an alerts configuration modal
    console.log("Opening alerts configuration...")
  }

  const handleConfigure = () => {
    // In a real app, this would open settings
    console.log("Opening dashboard configuration...")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <Button
            variant="outline"
            className="flex flex-col gap-2 h-auto py-4 bg-transparent hover:bg-primary/5 hover:border-primary/20 hover:scale-105 transition-all duration-200"
            onClick={handleExportData}
            disabled={isExporting}
          >
            <Download className={`w-5 h-5 ${isExporting ? "animate-bounce" : ""}`} />
            <span className="text-sm">{isExporting ? "Exporting..." : "Export Data"}</span>
          </Button>

          <Button
            variant="outline"
            className="flex flex-col gap-2 h-auto py-4 bg-transparent hover:bg-primary/5 hover:border-primary/20 hover:scale-105 transition-all duration-200"
            onClick={handleGenerateReport}
            disabled={isGenerating}
          >
            <FileText className={`w-5 h-5 ${isGenerating ? "animate-pulse" : ""}`} />
            <span className="text-sm">{isGenerating ? "Generating..." : "Generate Report"}</span>
          </Button>

          <Button
            variant="outline"
            className="flex flex-col gap-2 h-auto py-4 bg-transparent hover:bg-primary/5 hover:border-primary/20 hover:scale-105 transition-all duration-200"
            onClick={handleShareDashboard}
          >
            <Share2 className="w-5 h-5" />
            <span className="text-sm">Share Dashboard</span>
          </Button>

          <Button
            variant="outline"
            className="flex flex-col gap-2 h-auto py-4 bg-transparent hover:bg-primary/5 hover:border-primary/20 hover:scale-105 transition-all duration-200"
            onClick={handleRefreshData}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-5 h-5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span className="text-sm">{isRefreshing ? "Refreshing..." : "Refresh Data"}</span>
          </Button>

          <Button
            variant="outline"
            className="flex flex-col gap-2 h-auto py-4 bg-transparent hover:bg-primary/5 hover:border-primary/20 hover:scale-105 transition-all duration-200"
            onClick={handleSetAlerts}
          >
            <AlertCircle className="w-5 h-5" />
            <span className="text-sm">Set Alerts</span>
          </Button>

          <Button
            variant="outline"
            className="flex flex-col gap-2 h-auto py-4 bg-transparent hover:bg-primary/5 hover:border-primary/20 hover:scale-105 transition-all duration-200"
            onClick={handleConfigure}
          >
            <Settings className="w-5 h-5" />
            <span className="text-sm">Configure</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
