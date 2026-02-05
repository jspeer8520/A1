import { NextRequest, NextResponse } from "next/server";
import { MasterSupervisor } from "@/services/master_supervisor";

const supervisor = new MasterSupervisor();

export async function GET() {
  const { systemProof, certificate } = await supervisor.generateCompletionProof();
  return NextResponse.json({ success: true, data: { systemProof, certificate } });
}
