import { useSubscription } from '@/context/SubscriptionContext';
import { AIAgentType } from '@/types/subscription';

interface UseFeatureAccessOptions {
  feature: AIAgentType;
  fallback?: () => void;
}

/**
 * Hook to check if current store has access to a feature
 * Returns boolean and can trigger fallback (e.g., redirect to upgrade)
 */
export function useFeatureAccess({ feature, fallback }: UseFeatureAccessOptions) {
  const { hasFeature, tier } = useSubscription();

  const hasAccess = hasFeature(feature);

  if (!hasAccess && fallback) {
    fallback();
  }

  return {
    hasAccess,
    tier,
    featureName: feature,
  };
}

/**
 * Hook to check multiple features at once
 */
export function useMultipleFeatures(features: AIAgentType[]) {
  const { hasFeature } = useSubscription();

  return {
    hasAllFeatures: features.every(f => hasFeature(f)),
    hasAnyFeature: features.some(f => hasFeature(f)),
    missingFeatures: features.filter(f => !hasFeature(f)),
  };
}
