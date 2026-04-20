import { NextResponse } from "next/server"

// Mock AI predictions
const generateAIPredictions = () => {
  return [
    {
      id: 1,
      type: "otolith_classification",
      species: "Atlantic Cod",
      confidence: 0.94,
      timestamp: new Date().toISOString(),
    },
    {
      id: 2,
      type: "dna_sequence_match",
      species: "Bluefin Tuna",
      confidence: 0.87,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      type: "otolith_classification",
      species: "Haddock",
      confidence: 0.91,
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
  ]
}

export async function GET() {
  try {
    const data = generateAIPredictions()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch AI predictions" }, { status: 500 })
  }
}
