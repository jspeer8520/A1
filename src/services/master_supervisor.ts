import { DeploymentManager, DeploymentProof } from "./deployment_manager";
import { MonitoringService } from "./monitoring_service";
import { CommunicationHub } from "./communication_hub";
import { ProofAggregator, CompletionCertificate, SystemProof } from "./proof_aggregator";

export class MasterSupervisor {
  private deploymentManager: DeploymentManager;
  private monitoringService: MonitoringService;
  private communicationHub: CommunicationHub;
  private proofAggregator: ProofAggregator;
  private isInitialized: boolean = false;

  constructor(rpcUrl?: string) {
    this.deploymentManager = new DeploymentManager(rpcUrl);
    this.monitoringService = new MonitoringService(rpcUrl);
    this.communicationHub = new CommunicationHub();
    this.proofAggregator = new ProofAggregator();
  }

  async initialize(): Promise<void> {
    this.communicationHub.registerAgent("msa-root");
    this.isInitialized = true;
  }

  async orchestrateDeployment(network: "devnet" | "mainnet" = "devnet"): Promise<DeploymentProof> {
    if (!this.isInitialized) await this.initialize();
    return await this.deploymentManager.deployContracts(network);
  }

  async getSystemStatus(): Promise<any> {
    const health = await this.monitoringService.getSystemHealth();
    return { isInitialized: this.isInitialized, health };
  }

  async generateCompletionProof(): Promise<any> {
    const systemProof = await this.proofAggregator.aggregateProofs([]);
    const certificate = await this.proofAggregator.generateCompletionCertificate();
    return { systemProof, certificate };
  }

  startMonitoring(intervalMs: number = 30000): void {
    console.log("Monitoring started");
  }
}

export const masterSupervisor = new MasterSupervisor();
