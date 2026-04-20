import { NextResponse } from "next/server"

// Mock biodiversity data
const generateBiodiversityData = () => {
  return {
    pelagic: Math.floor(Math.random() * 60) + 120,
    benthic: Math.floor(Math.random() * 60) + 80,
    crustaceans: Math.floor(Math.random() * 40) + 60,
    others: Math.floor(Math.random() * 40) + 40,
  }
}

export async function GET() {
  try {
    const data = generateBiodiversityData()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch biodiversity data" }, { status: 500 })
  }
}
