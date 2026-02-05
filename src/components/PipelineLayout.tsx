"use client";

import { usePathname, useRouter } from "next/navigation";
import { useWallet } from "@solana/wallet-adapter-react";

const steps = [
  { href: "/terms", label: "Terms", number: 1 },
  { href: "/operators", label: "Operators Agreement", number: 2 },
  { href: "/licensing", label: "Licensing", number: 3 },
  { href: "/integration", label: "Store Integration", number: 4 },
  { href: "/onboarding", label: "Application", number: 5 },
];

export default function PipelineLayout({
  children,
  nextHref,
  nextLabel,
  onNext,
  disableNext,
}: {
  children: React.ReactNode;
  nextHref?: string;
  nextLabel?: string;
  onNext?: () => void;
  disableNext?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { connected } = useWallet();

  const currentIndex = steps.findIndex((s) => s.href === pathname);

  if (!connected) {
    return (
      <div className="space-y-6">
        <Stepper currentIndex={-1} />
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-8 text-center">
          <p className="text-[var(--text-secondary)] mb-4">
            Please connect your wallet on the home page to begin the onboarding
            process.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 px-6 rounded-md hover:bg-[var(--accent-hover)] transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  function handleNext() {
    if (onNext) onNext();
    if (nextHref) router.push(nextHref);
  }

  return (
    <div className="space-y-6">
      <Stepper currentIndex={currentIndex} />
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-8">
        {children}
      </div>
      <div className="flex justify-between items-center">
        {currentIndex > 0 ? (
          <button
            onClick={() => router.push(steps[currentIndex - 1].href)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium transition-colors"
          >
            &larr; Back to {steps[currentIndex - 1].label}
          </button>
        ) : (
          <button
            onClick={() => router.push("/")}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium transition-colors"
          >
            &larr; Back to Home
          </button>
        )}
        {nextHref && (
          <button
            onClick={handleNext}
            disabled={disableNext}
            className="bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 px-8 rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {nextLabel || "Continue"} &rarr;
          </button>
        )}
      </div>
    </div>
  );
}

function Stepper({ currentIndex }: { currentIndex: number }) {
  return (
    <div className="flex items-center justify-between gap-2">
      {steps.map((step, i) => {
        const isComplete = i < currentIndex;
        const isCurrent = i === currentIndex;

        return (
          <div key={step.href} className="flex items-center flex-1 last:flex-initial">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                  isComplete
                    ? "bg-[var(--accent)] text-[var(--bg-dark)]"
                    : isCurrent
                    ? "bg-[var(--accent)] text-[var(--bg-dark)] ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg-page)]"
                    : "bg-[var(--border)] text-[var(--text-secondary)]"
                }`}
              >
                {isComplete ? "\u2713" : step.number}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  isCurrent
                    ? "text-[var(--accent)]"
                    : isComplete
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-px mx-3 ${
                  isComplete ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
