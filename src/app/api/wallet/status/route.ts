import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      status: "200 OK",
      message: "Wallet connection service is operational",
      service: "WalletConnectionAgent",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
