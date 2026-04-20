import { NextResponse } from "next/server"

// Mock ocean data
const generateOceanData = () => {
  const data = []
  const baseDate = new Date()
  baseDate.setDate(baseDate.getDate() - 30)

  for (let i = 0; i < 30; i++) {
    const date = new Date(baseDate)
    date.setDate(date.getDate() + i)

    data.push({
      date: date.toISOString().split("T")[0],
      temperature: Math.round((18.5 + Math.random() * 5.7) * 10) / 10,
      salinity: Math.round((34.5 + Math.random() * 2.3) * 10) / 10,
      chlorophyll: Math.round((0.8 + Math.random() * 2.4) * 100) / 100,
    })
  }

  return data
}

export async function GET() {
  try {
    const data = generateOceanData()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch ocean data" }, { status: 500 })
  }
}
