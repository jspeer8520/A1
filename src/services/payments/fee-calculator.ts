import { MerchantTier, FeeCalculation } from './types';

export class FeeCalculator {
  private static readonly FEE_RATES: Record<MerchantTier, number> = {
    [MerchantTier.BASIC]: 0.03,
    [MerchantTier.BRONZE]: 0.05,
    [MerchantTier.SILVER]: 0.07,
    [MerchantTier.GOLD]: 0.09,
    [MerchantTier.PLATINUM]: 0.12,
    [MerchantTier.ENTERPRISE]: 0.15
  };

  static calculate(grossAmount: number, merchantTier: MerchantTier): FeeCalculation {
    const feeRate = this.FEE_RATES[merchantTier];
    const platformFee = grossAmount * feeRate;
    const netAmount = grossAmount - platformFee;

    return {
      grossAmount,
      platformFee: Math.round(platformFee * 100) / 100, // Round to 2 decimal places
      netAmount: Math.round(netAmount * 100) / 100,
      feeRate
    };
  }

  static getFeeRate(tier: MerchantTier): number {
    return this.FEE_RATES[tier];
  }

  static validateTier(tier: string): tier is MerchantTier {
    return Object.values(MerchantTier).includes(tier as MerchantTier);
  }
}
