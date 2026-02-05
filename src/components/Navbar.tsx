"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ConnectButton from "@/components/ConnectButton";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/terms", label: "Onboarding", isPipeline: true },
];

export default function Navbar() {
  const pathname = usePathname();

  const pipelinePages = ["/terms", "/operators", "/licensing", "/integration", "/onboarding"];
  const isInPipeline = pipelinePages.includes(pathname);

  return (
    <header className="bg-[var(--bg-dark)] border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left: Logo + Brand */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/optik_bird.svg"
            alt="OPTIK"
            width={36}
            height={36}
            className="shrink-0"
          />
          <span className="text-lg font-bold leading-tight">
            <span className="text-[var(--accent)]">OPTIK</span>{" "}
            <span className="text-[var(--text-primary)] hidden sm:inline">
              E-Commerce Ecosystem
            </span>
          </span>
        </Link>

        {/* Right: Nav links + Connect Wallet */}
        <nav className="flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.isPipeline && isInPipeline);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[var(--accent)] text-[var(--bg-dark)]"
                    : "bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--border)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <ConnectButton />
        </nav>
      </div>
    </header>
  );
}
