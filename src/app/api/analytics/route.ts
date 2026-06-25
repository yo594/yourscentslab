import { NextResponse } from "next/server";

export async function GET() {
  const now = Date.now();
  const seed = Math.floor(now / 10000);

  return NextResponse.json({
    onlineVisitors: 180 + (seed % 37),
    liveOrders: 8 + (seed % 5),
    liveSales: 1240 + (seed % 18) * 85,
    conversionRate: 6.4 + ((seed % 8) / 10),
    updatedAt: new Date(now).toISOString()
  });
}

