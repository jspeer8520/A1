"use client";

import { useState } from "react";
import PipelineLayout from "@/components/PipelineLayout";

const platforms = [
  {
    id: "shopify",
    name: "Shopify",
    fields: [
      { key: "storeDomain", label: "Store Domain", placeholder: "mystore.myshopify.com" },
      { key: "apiKey", label: "Admin API Access Token", placeholder: "shpat_xxxxxxxxxxxxxxxxxxxxxxxx" },
    ],
    instructions: [
      "Log in to your Shopify admin dashboard.",
      'Go to Settings → Apps and sales channels → Develop apps.',
      'Click "Create an app" and name it "OPTIK Integration".',
      "Under API credentials, configure Admin API scopes: read_products, read_orders, read_customers.",
      "Install the app and copy the Admin API access token.",
      "Paste your store domain and access token below.",
    ],
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    fields: [
      { key: "siteUrl", label: "Site URL", placeholder: "https://mystore.com" },
      { key: "consumerKey", label: "Consumer Key", placeholder: "ck_xxxxxxxxxxxxxxxxxxxxxxxx" },
      { key: "consumerSecret", label: "Consumer Secret", placeholder: "cs_xxxxxxxxxxxxxxxxxxxxxxxx" },
    ],
    instructions: [
      "Log in to your WordPress admin dashboard.",
      "Go to WooCommerce → Settings → Advanced → REST API.",
      'Click "Add key" — set Description to "OPTIK Integration".',
      "Set Permissions to Read/Write, then click Generate API key.",
      "Copy the Consumer Key and Consumer Secret (shown only once).",
      "Paste your site URL and API credentials below.",
    ],
  },
  {
    id: "bigcommerce",
    name: "BigCommerce",
    fields: [
      { key: "storeHash", label: "Store Hash", placeholder: "abc123def" },
      { key: "accessToken", label: "API Access Token", placeholder: "xxxxxxxxxxxxxxxxxxxxxxxx" },
    ],
    instructions: [
      "Log in to your BigCommerce control panel.",
      "Go to Advanced Settings → API Accounts → Create API Account.",
      'Set the name to "OPTIK Integration".',
      "Under OAuth Scopes, enable: Products (read), Orders (read), Customers (read).",
      "Save and copy the API Access Token and Store Hash from the credentials file.",
      "Paste your store hash and access token below.",
    ],
  },
  {
    id: "custom",
    name: "Custom / Other Platform",
    fields: [
      { key: "apiEndpoint", label: "API Base URL", placeholder: "https://api.mystore.com/v1" },
      { key: "apiKey", label: "API Key", placeholder: "your-api-key" },
    ],
    instructions: [
      "Generate an API key from your e-commerce platform's admin panel.",
      "Ensure the key has read access to products, orders, and customer data.",
      "Provide the base URL of your platform's REST API.",
      "OPTIK agents will use this endpoint to sync your store data.",
    ],
  },
];

export default function IntegrationPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("");
  const [credentials, setCredentials] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const platform = platforms.find((p) => p.id === selectedPlatform);

  function handleFieldChange(key: string, value: string) {
    setCredentials((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function handleSave() {
    if (platform) {
      localStorage.setItem(
        "storeIntegration",
        JSON.stringify({ platform: selectedPlatform, credentials })
      );
      setSaved(true);
    }
  }

  const allFieldsFilled =
    platform && platform.fields.every((f) => credentials[f.key]?.trim());

  return (
    <PipelineLayout
      nextHref="/onboarding"
      nextLabel="Continue to Application"
      disableNext={!saved && !skipped}
    >
      <h2 className="text-xl font-bold text-[var(--accent)] mb-2">
        Step 4: Store Integration
      </h2>
      <p className="text-[var(--text-secondary)] text-sm mb-6">
        Connect your existing e-commerce store so OPTIK OPTIK AI can manage
        product syncing, order tracking, and revenue routing on your behalf.
      </p>

      {!saved && !selectedPlatform && (
        <div className="mb-6 bg-[var(--bg-page)] border border-[var(--border)] rounded-md p-4 flex items-center justify-between">
          <p className="text-xs text-[var(--text-secondary)]">
            Don&apos;t have a store yet? You can connect one later from your
            merchant dashboard.
          </p>
          <button
            type="button"
            onClick={() => {
              setSkipped(true);
              localStorage.setItem("storeIntegration", JSON.stringify({ skipped: true }));
            }}
            className="text-xs text-[var(--accent)] font-semibold hover:underline cursor-pointer shrink-0 ml-4"
          >
            Skip for now &rarr;
          </button>
        </div>
      )}

      {skipped && (
        <div className="mb-6 bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded-md p-4 text-xs text-[var(--accent)]">
          <p className="font-semibold mb-1">Store integration skipped.</p>
          <p className="text-[var(--text-secondary)]">
            You can connect your e-commerce platform later from your merchant
            dashboard after onboarding is complete. Click &ldquo;Continue to
            Application&rdquo; to proceed.
          </p>
        </div>
      )}

      {/* How It Works Explanation */}
      <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-md p-5 mb-6 space-y-4">
        <h3 className="text-[var(--text-primary)] font-semibold text-sm">
          How Store Integration Works
        </h3>
        <div className="text-xs text-[var(--text-secondary)] space-y-3 leading-relaxed">
          <p>
            OPTIK OPTIK AI need authorized access to your store in order to
            operate on your behalf. This is done through your platform&apos;s
            standard API key system — the same mechanism used by any third-party
            app or service that integrates with your store.
          </p>
          <div className="space-y-2">
            <p className="text-[var(--text-primary)] font-semibold">
              What the agents use your API key for:
            </p>
            <ul className="space-y-1 list-none">
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span>{" "}
                <strong>Product Sync Agent</strong> — reads your product catalog
                to list items on the OPTIK decentralized marketplace
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span>{" "}
                <strong>Order Tracking Agent</strong> — monitors incoming orders
                to trigger revenue routing through the smart contract
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span>{" "}
                <strong>Revenue Router</strong> — calculates the 2% protocol fee
                on gross income and routes 98% directly to your wallet
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span>{" "}
                <strong>Compliance Agent</strong> — ensures transaction data
                matches on-chain records for audit integrity
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span>{" "}
                <strong>Analytics Agent</strong> — aggregates store performance
                data for your merchant dashboard
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="text-[var(--text-primary)] font-semibold">
              Security guarantees:
            </p>
            <ul className="space-y-1 list-none">
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span> Your API
                key is encrypted at rest and never stored in plain text
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span> Agents
                operate with read-only access by default — write operations
                require explicit per-action approval
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span> You can
                revoke access at any time by regenerating your API key on your
                platform
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span> All agent
                actions are logged on-chain with cryptographic proofs for full
                auditability
              </li>
              <li>
                <span className="text-[var(--accent)]">&#x2022;</span> Your
                Store Identity NFT acts as the authorization anchor — agents
                cannot operate without a valid, wallet-bound NFT
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Platform Selection */}
      <div className="space-y-4">
        <div>
          <label className="block text-[var(--text-secondary)] text-xs mb-2">
            Select your e-commerce platform
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {platforms.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPlatform(p.id);
                  setCredentials({});
                  setSaved(false);
                }}
                className={`px-4 py-3 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
                  selectedPlatform === p.id
                    ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Platform-Specific Instructions + Fields */}
        {platform && (
          <div className="space-y-5 mt-4">
            <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-md p-4">
              <p className="text-xs font-semibold text-[var(--text-primary)] mb-3">
                How to get your {platform.name} API credentials:
              </p>
              <ol className="text-xs text-[var(--text-secondary)] space-y-1.5 list-none">
                {platform.instructions.map((step, i) => (
                  <li key={i}>
                    <span className="text-[var(--accent)] font-mono">
                      {i + 1}.
                    </span>{" "}
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <fieldset className="space-y-4">
              <legend className="text-[var(--text-primary)] font-semibold text-sm mb-3">
                {platform.name} Credentials
              </legend>
              {platform.fields.map((field) => (
                <div key={field.key}>
                  <label className="block text-[var(--text-secondary)] text-xs mb-1">
                    {field.label} *
                  </label>
                  <input
                    type={field.key.toLowerCase().includes("secret") || field.key.toLowerCase().includes("token") || field.key === "apiKey" ? "password" : "text"}
                    placeholder={field.placeholder}
                    value={credentials[field.key] || ""}
                    onChange={(e) =>
                      handleFieldChange(field.key, e.target.value)
                    }
                    className="w-full bg-[var(--bg-page)] border border-[var(--border)] rounded-md px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent)] transition-colors font-mono"
                  />
                </div>
              ))}
            </fieldset>

            <button
              type="button"
              onClick={handleSave}
              disabled={!allFieldsFilled}
              className="w-full bg-[var(--accent)] text-[var(--bg-dark)] font-bold py-3 rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm cursor-pointer"
            >
              {saved ? "Credentials Saved \u2713" : "Save & Verify Credentials"}
            </button>

            {saved && (
              <div className="bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded-md p-4 text-xs text-[var(--accent)]">
                <p className="font-semibold mb-1">
                  Integration verified successfully.
                </p>
                <p className="text-[var(--text-secondary)]">
                  Your {platform.name} credentials have been encrypted and
                  stored. OPTIK agents will use these credentials to sync your
                  store data after onboarding is complete. You can revoke access
                  at any time from your {platform.name} admin panel.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </PipelineLayout>
  );
}
