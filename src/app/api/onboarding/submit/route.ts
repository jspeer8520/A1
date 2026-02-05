import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const {
    storeName,
    dbaName,
    email,
    website,
    jurisdiction,
    businessType,
    wallet,
    tier,
  } = await req.json();

  if (!wallet) {
    return NextResponse.json(
      { error: "Wallet connection required" },
      { status: 401 }
    );
  }

  if (!storeName || !email || !website || !jurisdiction || !businessType) {
    return NextResponse.json(
      { error: "All required fields must be completed" },
      { status: 400 }
    );
  }

  if (!tier || tier < 1 || tier > 6) {
    return NextResponse.json(
      { error: "Invalid subscription tier" },
      { status: 400 }
    );
  }

  // TODO: Integrate with MasterExecutionAgent for real onboarding
  // Steps:
  // 1. Validate OPTIK token backing
  // 2. Run KYC/KYB verification
  // 3. Upload metadata to IPFS
  // 4. Mint StoreIdentityNFT on Solana with tier encoding
  // 5. Update Store Registry
  // 6. Activate Revenue Router with tier-based fee
  // 7. Cache store profile with subscription info

  const storeId = crypto.randomUUID();
  const tokenId = crypto.randomUUID();

  // Cache store profile in response (client will save to localStorage)
  const storeProfile = {
    storeId,
    walletAddress: wallet,
    subscriptionTier: tier,
    legalBusinessName: storeName,
    dbaName,
    contactEmail: email,
    website,
    jurisdiction,
    businessType,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  return NextResponse.json({
    tokenId,
    storeName,
    wallet,
    tier,
    storeProfile,
    status: "onboarded",
  });
}
