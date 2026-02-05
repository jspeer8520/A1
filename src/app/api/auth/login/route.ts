import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { wallet } = await req.json();

  if (!wallet) {
    return NextResponse.json(
      { error: "Wallet address is required" },
      { status: 400 }
    );
  }

  // TODO: Implement signature verification for production
  // In production, require the client to sign a message and verify it here
  // using @solana/web3.js PublicKey + nacl.sign.detached.verify
  const token = Buffer.from(`${wallet}:${Date.now()}`).toString("base64");

  return NextResponse.json({ token, wallet });
}
