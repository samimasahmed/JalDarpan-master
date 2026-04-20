import { NextResponse } from "next/server"

// Mock fish distribution data
const generateFishData = () => {
  const species = ["Atlantic Cod", "Bluefin Tuna", "Haddock", "Mackerel", "Sardine", "Anchovy", "Sea Bass", "Flounder"]

  const regions = ["North Atlantic", "Mediterranean", "Baltic Sea"]

  return species.map((species) => ({
    species,
    abundance: Math.floor(Math.random() * 450) + 50,
    region: regions[Math.floor(Math.random() * regions.length)],
  }))
}

export async function GET() {
  try {
    const data = generateFishData()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch fish data" }, { status: 500 })
  }
}
