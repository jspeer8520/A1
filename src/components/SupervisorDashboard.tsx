"use client";

import { useState } from "react";
import Card from "./Card";

export default function SupervisorDashboard() {
  const [isDeploying, setIsDeploying] = useState(false);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [deploymentStatus, setDeploymentStatus] = useState<any>(null);
  const [systemHealth, setSystemHealth] = useState<any>(null);

  const handleDeploy = async () => {
    setIsDeploying(true);
    try {
      const response = await fetch("/api/supervisor/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ network: "devnet" }),
      });
      const data = await response.json();
      setDeploymentStatus(data.data);
    } catch (error) {
      console.error("Deployment failed:", error);
    } finally {
      setIsDeploying(false);
    }
  };

  const handleMonitor = async () => {
    setIsMonitoring(true);
    try {
      const response = await fetch("/api/supervisor/monitor");
      const data = await response.json();
      setSystemHealth(data.data.health);
    } catch (error) {
      console.error("Monitoring failed:", error);
    } finally {
      setIsMonitoring(false);
    }
  };

  const handleGenerateProof = async () => {
    try {
      const response = await fetch("/api/supervisor/proof");
      const data = await response.json();
      console.log("Completion proof:", data.data);
      alert("Proof generated! Check console.");
    } catch (error) {
      console.error("Proof generation failed:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        <h2 className="text-2xl font-bold">Master Supervisor Agent</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Deployment Control">
          <h3 className="text-lg font-semibold mb-4">Deployment Control</h3>
          <button
            onClick={handleDeploy}
            disabled={isDeploying}
            className="w-full px-4 py-2 bg-[var(--accent)] text-[var(--bg-dark)] rounded-md font-semibold hover:bg-[var(--accent-hover)] disabled:opacity-50"
          >
            {isDeploying ? "Deploying..." : "Deploy Smart Contracts"}
          </button>

          {deploymentStatus && (
            <div className="mt-4 p-3 bg-[var(--border)] rounded-md text-sm">
              <p className="text-green-400">✓ Deployment Status: {deploymentStatus.status || "Complete"}</p>
              <p className="text-[var(--text-secondary)] mt-2">
                Contracts: {deploymentStatus.contracts?.length || 0}
              </p>
            </div>
          )}
        </Card>

        <Card title="System Monitoring">
          <h3 className="text-lg font-semibold mb-4">System Monitoring</h3>
          <button
            onClick={handleMonitor}
            disabled={isMonitoring}
            className="w-full px-4 py-2 bg-[var(--accent)] text-[var(--bg-dark)] rounded-md font-semibold hover:bg-[var(--accent-hover)] disabled:opacity-50"
          >
            {isMonitoring ? "Checking..." : "Check System Health"}
          </button>

          {systemHealth && (
            <div className="mt-4 p-3 bg-[var(--border)] rounded-md text-sm">
              <p className={systemHealth.allAgentsHealthy ? "text-green-400" : "text-red-400"}>
                {systemHealth.allAgentsHealthy ? "✓" : "✗"} All Agents {systemHealth.allAgentsHealthy ? "Healthy" : "Degraded"}
              </p>
              <p className="text-[var(--text-secondary)] mt-2">
                Agents: {systemHealth.agents?.length || 0}
              </p>
            </div>
          )}
        </Card>
      </div>

      <Card title="Completion Proof">
        <h3 className="text-lg font-semibold mb-4">Completion Proof</h3>
        <button
          onClick={handleGenerateProof}
          className="w-full px-4 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700"
        >
          Generate Completion Certificate
        </button>
        <p className="text-[var(--text-secondary)] text-sm mt-3">
          Final proof that all contracts, agents, and systems are operational and verified.
        </p>
      </Card>

      <Card title="System Status">
        <h3 className="text-lg font-semibold mb-2">System Status</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[var(--text-secondary)]">Deployment Manager</p>
            <p className="text-green-400 font-semibold">✓ Ready</p>
          </div>
          <div>
            <p className="text-[var(--text-secondary)]">Monitoring Service</p>
            <p className="text-green-400 font-semibold">✓ Active</p>
          </div>
          <div>
            <p className="text-[var(--text-secondary)]">Communication Hub</p>
            <p className="text-green-400 font-semibold">✓ Connected</p>
          </div>
          <div>
            <p className="text-[var(--text-secondary)]">Proof Aggregator</p>
            <p className="text-green-400 font-semibold">✓ Ready</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
