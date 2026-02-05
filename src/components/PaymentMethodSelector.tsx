// packages/dashboard/src/components/PaymentMethodSelector.tsx
'use client';

import React, { useState } from 'react';
import { PaymentMethod } from '@/lib/unified-payment-handler';

interface PaymentMethodSelectorProps {
  baseAmount: number;
  tier: number;
  onSelect: (method: PaymentMethod) => void;
  disabled?: boolean;
}

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  baseAmount,
  tier,
  onSelect,
  disabled,
}) => {
  const [selected, setSelected] = useState<PaymentMethod>('stripe');

  const TIER_FEES: Record<number, number> = {
    1: 3, 2: 5, 3: 7, 4: 9, 5: 12, 6: 15,
  };

  const feePercentage = TIER_FEES[tier] || 3;
  const feeAmount = (baseAmount * feePercentage) / 100;
  const baseInDollars = baseAmount / 100;

  const methods: { id: PaymentMethod; label: string; description: string; badge?: string }[] = [
    {
      id: 'stripe',
      label: 'Credit/Debit Card',
      description: 'Instant payment via Stripe',
      badge: 'FAST',
    },
    {
      id: 'paypal',
      label: 'PayPal',
      description: 'Secure PayPal payment',
      badge: 'SECURE',
    },
    {
      id: 'solana',
      label: 'Solana Wallet',
      description: 'Native SOL payment (no intermediaries)',
      badge: 'DIRECT',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">Payment Breakdown</h3>
        <p className="text-gray-700">
          Base Amount: <span className="font-bold">${baseInDollars.toFixed(2)}</span>
        </p>
        <p className="text-gray-700">
          Platform Fee ({feePercentage}%): <span className="font-bold">${(feeAmount / 100).toFixed(2)}</span>
        </p>
        <p className="text-lg font-bold text-blue-600 mt-2">
          Total: ${((baseAmount + feeAmount) / 100).toFixed(2)}
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold">Select Payment Method</h3>
        {methods.map((method) => (
          <label key={method.id} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition">
            <input
              type="radio"
              name="payment-method"
              value={method.id}
              checked={selected === method.id}
              onChange={() => setSelected(method.id)}
              disabled={disabled}
              className="w-4 h-4"
            />
            <div className="ml-4 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{method.label}</span>
                {method.badge && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">{method.badge}</span>
                )}
              </div>
              <p className="text-sm text-gray-600">{method.description}</p>
            </div>
          </label>
        ))}
      </div>

      <button
        onClick={() => onSelect(selected)}
        disabled={disabled}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
      >
        Continue with {methods.find(m => m.id === selected)?.label}
      </button>
    </div>
  );
};