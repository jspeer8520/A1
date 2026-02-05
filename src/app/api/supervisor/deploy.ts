import { NextRequest, NextResponse } from "next/server";
import { MasterSupervisor } from "@/services/master_supervisor";

const supervisor = new MasterSupervisor();

export async function POST(request: NextRequest) {
  const body = await request.json();
  const proof = await supervisor.orchestrateDeployment(body.network || "devnet");
  return NextResponse.json({ success: true, data: proof });
}

export async function GET() {
  const status = await supervisor.getSystemStatus();
  return NextResponse.json({ success: true, data: status });
}
